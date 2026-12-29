const PDFLIB_URL = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/+esm';
let pdfLibPromise;
const toolDefinitions = {
  'create-pdf': { title:'Create PDF', description:'Create a PDF from text or image files.', accept:'image/png,image/jpeg,.png,.jpg,.jpeg', multiple:true, fields:'create' },
  'combine-files': { title:'Combine files', description:'Merge selected PDFs in the order shown by the file picker.', accept:'.pdf,application/pdf', multiple:true, fields:'combine' },
  'organize-pages': { title:'Organize pages', description:'Extract selected pages, remove pages, reorder pages or rotate the complete document.', accept:'.pdf,application/pdf', multiple:false, fields:'organize' },
  'watermark': { title:'Watermark', description:'Apply a text watermark to every page of a PDF.', accept:'.pdf,application/pdf', multiple:false, fields:'watermark' },
  'headers-footers': { title:'Headers & footers', description:'Add text, page numbers and dates to each page.', accept:'.pdf,application/pdf', multiple:false, fields:'headers' },
  'bates-numbering': { title:'Bates numbering', description:'Stamp sequential Bates identifiers on every page.', accept:'.pdf,application/pdf', multiple:false, fields:'bates' }
};
let activeTool = null;
const toolEl = id => document.getElementById(id);
function toolOptionsMarkup(type) {
  if (type === 'create') return `<label class="tool-field-label" for="toolText">Text content (optional)</label><textarea id="toolText" rows="7" placeholder="Type text to place in the PDF. You may also select JPG or PNG images above."></textarea>`;
  if (type === 'combine') return `<p class="tool-help">Choose at least two PDFs. The selection order is the merge order.</p>`;
  if (type === 'organize') return `<label class="tool-field-label" for="pageOperation">Operation</label><select id="pageOperation"><option value="extract">Extract page range into a new PDF</option><option value="delete">Delete page range</option><option value="rotate">Rotate all pages</option><option value="reorder">Reorder all pages</option></select><label class="tool-field-label" for="pageRange">Pages / order</label><input id="pageRange" type="text" placeholder="Example: 1,3-5 (or 3,1,2 for reorder)"><p class="tool-help">Page numbers start at 1. For rotate, enter 90, 180 or 270 in this field.</p>`;
  if (type === 'watermark') return `<label class="tool-field-label" for="watermarkText">Watermark text</label><input id="watermarkText" value="CONFIDENTIAL" maxlength="80"><label class="tool-field-label" for="watermarkOpacity">Opacity</label><input id="watermarkOpacity" type="range" min="0.08" max="0.5" step="0.02" value="0.18">`;
  if (type === 'headers') return `<label class="tool-field-label" for="headerText">Header text (optional)</label><input id="headerText" maxlength="120" placeholder="Organisation / document title"><label class="tool-field-label" for="footerText">Footer text (optional)</label><input id="footerText" maxlength="120" placeholder="Reference / footer text"><label class="tool-field-label" for="addPageNumbers"><input id="addPageNumbers" type="checkbox" checked> Add page numbers</label>`;
  if (type === 'bates') return `<label class="tool-field-label" for="batesPrefix">Prefix</label><input id="batesPrefix" maxlength="30" value="BMN-"><label class="tool-field-label" for="batesStart">Starting number</label><input id="batesStart" type="number" min="0" value="1"><label class="tool-field-label" for="batesDigits">Number of digits</label><input id="batesDigits" type="number" min="1" max="12" value="6">`;
  return '';
}
function openTool(toolId) {
  const definition = toolDefinitions[toolId];
  if (!definition) { toast('This operation is not included in the current build.', 'error'); return; }
  activeTool = toolId;
  toolEl('toolTitle').textContent = definition.title;
  toolEl('toolDescription').textContent = definition.description;
  const picker = toolEl('toolFiles');
  picker.accept = definition.accept;
  picker.multiple = definition.multiple;
  picker.value = '';
  toolEl('toolOptions').innerHTML = toolOptionsMarkup(definition.fields);
  toolEl('toolStatus').textContent = 'Ready.';
  toolEl('toolOutput').replaceChildren();
  toolEl('toolOutputHint').textContent = 'Your processed document will appear here.';
  window.BMN_NEXUS.navigate('tool');
}
async function loadPdfLib() {
  if (!pdfLibPromise) pdfLibPromise = import(PDFLIB_URL);
  return pdfLibPromise;
}
function parsePageRange(value, total) {
  const pages = new Set();
  for (const part of value.split(',').map(x => x.trim()).filter(Boolean)) {
    const match = part.match(/^(\d+)(?:-(\d+))?$/);
    if (!match) throw new Error(`Invalid page range item: ${part}`);
    const start = Number(match[1]), end = Number(match[2] || match[1]);
    if (start < 1 || end < start || end > total) throw new Error(`Page range ${part} is outside this document (1–${total}).`);
    for (let page = start; page <= end; page++) pages.add(page - 1);
  }
  if (!pages.size) throw new Error('Enter at least one page number.');
  return [...pages].sort((a,b)=>a-b);
}
function showToolDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = filename; link.className = 'button button-primary';
  link.textContent = `Download ${filename}`;
  toolEl('toolOutput').replaceChildren(link);
  toolEl('toolOutputHint').textContent = `Finished · ${blob.size.toLocaleString()} bytes`;
  const save = document.createElement('button');
  save.type = 'button'; save.className = 'button button-secondary'; save.textContent = 'Save in local workspace';
  save.addEventListener('click', async () => {
    const file = new File([blob], filename, {type:'application/pdf',lastModified:Date.now()});
    await window.BMN_NEXUS.rememberFile(file);
    window.BMN_NEXUS.toast('Processed PDF saved in your local workspace.');
  });
  toolEl('toolOutput').append(save);
  // Keep the URL alive while the download link is displayed.
  link.addEventListener('click', () => window.setTimeout(()=>URL.revokeObjectURL(url), 30000), {once:true});
}
async function runPdfTool() {
  if (!activeTool) return;
  const files = [...toolEl('toolFiles').files];
  const definition = toolDefinitions[activeTool];
  const needsFiles = activeTool !== 'create-pdf' || files.length > 0;
  if (needsFiles && !files.length && activeTool !== 'create-pdf') throw new Error('Select the source PDF file(s) first.');
  const status = toolEl('toolStatus');
  status.textContent = 'Processing…';
  toolEl('runTool').disabled = true;
  try {
    const lib = await loadPdfLib();
    const { PDFDocument, StandardFonts, rgb, degrees } = lib;
    let output, filename;
    if (activeTool === 'create-pdf') {
      const doc = await PDFDocument.create();
      const text = toolEl('toolText').value.trim();
      if (text) {
        const font = await doc.embedFont(StandardFonts.Helvetica);
        const page = doc.addPage();
        const lines = text.split(/\r?\n/);
        let y = page.getHeight()-55;
        for (const line of lines) { if (y < 45) { const next=doc.addPage(); y=next.getHeight()-55; } page.drawText(line.slice(0,180),{x:48,y,size:11,font,maxWidth:page.getWidth()-96,lineHeight:16}); y-=17; }
      }
      for (const file of files) {
        const bytes = await file.arrayBuffer();
        let image;
        if (/\.png$/i.test(file.name) || file.type === 'image/png') image = await doc.embedPng(bytes);
        else if (/\.jpe?g$/i.test(file.name) || file.type === 'image/jpeg') image = await doc.embedJpg(bytes);
        else throw new Error(`Unsupported create-PDF file: ${file.name}. Choose JPG or PNG images.`);
        const page=doc.addPage([image.width,image.height]);
        page.drawImage(image,{x:0,y:0,width:image.width,height:image.height});
      }
      if (!text && !files.length) throw new Error('Enter text or select at least one JPG/PNG image.');
      output=await doc.save(); filename='BMN-NEXUS-Created.pdf';
    } else if (activeTool === 'combine-files') {
      if (files.length < 2) throw new Error('Choose at least two PDF files to combine.');
      const merged=await PDFDocument.create();
      for (const file of files) {
        const src=await PDFDocument.load(await file.arrayBuffer());
        const copied=await merged.copyPages(src,src.getPageIndices());
        copied.forEach(page=>merged.addPage(page));
      }
      output=await merged.save(); filename='BMN-NEXUS-Combined.pdf';
    } else {
      const file=files[0];
      const doc=await PDFDocument.load(await file.arrayBuffer());
      const pages=doc.getPages();
      if (activeTool === 'organize-pages') {
        const operation=toolEl('pageOperation').value;
        const value=toolEl('pageRange').value.trim();
        if (operation==='rotate') {
          const angle=Number(value);
          if (![90,180,270].includes(angle)) throw new Error('Rotation must be 90, 180 or 270 degrees.');
          pages.forEach(page=>page.setRotation(degrees((page.getRotation().angle+angle)%360)));
        } else if (operation==='delete') {
          const indices=parsePageRange(value,pages.length).sort((a,b)=>b-a);
          if (indices.length===pages.length) throw new Error('You cannot delete every page.');
          indices.forEach(index=>doc.removePage(index));
        } else {
          let indices;
          if (operation==='extract') indices=parsePageRange(value,pages.length);
          else {
            const order=value.split(',').map(x=>Number(x.trim())-1);
            if (!order.length || order.some(x=>!Number.isInteger(x)||x<0||x>=pages.length) || new Set(order).size!==order.length || order.length!==pages.length) throw new Error('Reorder must list every page exactly once, e.g. 3,1,2.');
            indices=order;
          }
          const out=await PDFDocument.create();
          const copied=await out.copyPages(doc,indices);
          copied.forEach(page=>out.addPage(page));
          output=await out.save();
          filename=operation==='extract'?'BMN-NEXUS-Extracted-Pages.pdf':'BMN-NEXUS-Reordered.pdf';
        }
      } else if (activeTool === 'watermark') {
        const text=toolEl('watermarkText').value.trim();
        if (!text) throw new Error('Enter watermark text.');
        const font=await doc.embedFont(StandardFonts.HelveticaBold);
        const opacity=Number(toolEl('watermarkOpacity').value);
        pages.forEach(page=>{
          const {width,height}=page.getSize();
          page.drawText(text,{x:width*.12,y:height*.48,size:Math.min(48,width/Math.max(text.length*.62,1)),font,color:rgb(.55,.55,.55),opacity,rotate:degrees(-35)});
        });
      } else if (activeTool === 'headers-footers') {
        const header=toolEl('headerText').value.trim(), footer=toolEl('footerText').value.trim(), numbers=toolEl('addPageNumbers').checked;
        if (!header && !footer && !numbers) throw new Error('Enter header/footer text or enable page numbers.');
        const font=await doc.embedFont(StandardFonts.Helvetica);
        pages.forEach((page,index)=>{
          const {width,height}=page.getSize();
          if(header) page.drawText(header,{x:36,y:height-26,size:9,font,color:rgb(.2,.2,.2)});
          const foot=[footer,numbers?`Page ${index+1} of ${pages.length}`:''].filter(Boolean).join('  ·  ');
          if(foot) page.drawText(foot,{x:36,y:18,size:9,font,color:rgb(.2,.2,.2),maxWidth:width-72});
        });
      } else if (activeTool === 'bates-numbering') {
        const prefix=toolEl('batesPrefix').value, start=Number(toolEl('batesStart').value), digits=Number(toolEl('batesDigits').value);
        if (!Number.isInteger(start)||start<0||!Number.isInteger(digits)||digits<1||digits>12) throw new Error('Check the Bates starting number and digit count.');
        const font=await doc.embedFont(StandardFonts.Helvetica);
        pages.forEach((page,index)=>{
          const {width}=page.getSize();
          page.drawText(`${prefix}${String(start+index).padStart(digits,'0')}`,{x:width-150,y:18,size:9,font,color:rgb(.15,.15,.15)});
        });
      }
      if (!output) { output=await doc.save(); filename=`BMN-NEXUS-${activeTool}.pdf`; }
    }
    showToolDownload(new Blob([output],{type:'application/pdf'}),filename);
    status.textContent='Completed. Review the output and download or save it.';
    window.BMN_NEXUS.toast(`${definition.title} completed.`);
  } catch (error) {
    status.textContent=`Could not complete: ${error.message}`;
    throw error;
  } finally {
    toolEl('runTool').disabled=false;
  }
}
function bindToolWorkspace() {
  document.querySelectorAll('[data-tool]').forEach(button=>{
    button.addEventListener('click',()=>openTool(button.dataset.tool));
  });
  toolEl('toolBack').addEventListener('click',()=>window.BMN_NEXUS.navigate('all-tools'));
  toolEl('runTool').addEventListener('click',()=>runPdfTool().catch(error=>window.BMN_NEXUS.toast(error.message||'PDF operation failed.','error')));
  toolEl('clearTool').addEventListener('click',()=>{
    toolEl('toolFiles').value=''; toolEl('toolOutput').replaceChildren();
    toolEl('toolStatus').textContent='Ready.'; toolEl('toolOutputHint').textContent='Your processed document will appear here.';
  });
}
window.BMN_NEXUS_TOOLS = { open: openTool };

bindToolWorkspace();
