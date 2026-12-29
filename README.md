# BMN NEXUS — STARVATION

A browser-based, local-first PDF workspace developed from the supplied PrivateNebulaBatchScan project. It uses the supplied batch-signing engine as a separate destination and provides a separate multi-document PDF editor workspace.

## Run locally

1. Extract the ZIP archive.
2. Open a terminal in the `BMN-NEXUS` folder.
3. Run `python -m http.server 8080` (or use another static web server).
4. Visit `http://localhost:8080`.

A local server is recommended because PDF.js worker loading and browser file APIs can behave differently when opening `index.html` directly. The current build loads PDF.js, PDF-Lib and JSZip from public CDNs, so an internet connection is needed on first load. The PDF file contents for the supported local operations are processed in the browser; the CDN libraries themselves are fetched from their hosts.

## Main application structure

- **Home** — application landing page, shortcuts and session recent files.
- **PDF Editor** — multi-tab document workspace with top toolbar, page thumbnails, central PDF canvas and contextual tools panel.
- **Batch signing** — existing batch-signing engine, only revealed when the user chooses Batch signing.
- **Dedicated tools** — separate workspaces for combining, image-to-PDF, page organisation, page export, stamps, signatures, watermarks, headers/footers, Bates numbering, OCR, comparison, form inspection and text-to-HTML export.

## Functional in this build

- Open local PDFs in multiple editor tabs.
- Render pages with PDF.js and show page thumbnails.
- Navigate pages, zoom in/out, fit width, rotate the viewing canvas, print and download a copy.
- Merge multiple PDFs in selected order.
- Create PDFs from PNG/JPEG images.
- Export a selected PDF page as PNG.
- Rotate, move, extract and delete pages in a new output copy.
- Add a visible dynamic date/time stamp with signer and status.
- Add a typed signature mark, text comment, watermark, header/footer and Bates numbering to a new PDF copy.
- Run OCR on a rendered page using Tesseract.js (English language model; first use downloads the engine/language data).
- Inspect AcroForm field names.
- Compare extracted text between two PDFs (not visual pixel comparison).
- Export extracted PDF text to HTML.
- Keep the original PDF unchanged; editing actions download a separate output copy.

## Explicit limitations — not represented as complete

This build is a tested functional foundation, not a full Adobe Acrobat Pro replacement. The following need additional specialised engines, services, or security review before they can be advertised as working:

- Full object-level PDF text/image editing with font matching and reflow.
- Secure PDF password encryption and permission enforcement.
- Secure redaction that removes underlying text, graphics, and metadata.
- DOCX/XLSX/PPTX conversion with layout fidelity.
- Visual side-by-side PDF comparison with change annotations.
- Full AcroForm designer, field detection, validation and form flattening.
- Legally binding remote e-signature sending, identity checks, audit trail, reminders and recipient tracking.
- PDF/UA accessibility remediation and certification.
- Professional preflight, colour management and print-production tools.
- True size-optimising compression (current rewrite action is not guaranteed to reduce file size).
- AI Assistant, AI-generated summaries, grounded citations and PDF Spaces.
- Full PDF Portfolio package authoring.

The interface deliberately displays these as unavailable rather than presenting non-functional buttons as completed features. In particular, do not use a black rectangle overlay as redaction and do not treat a visible typed/drawn signature as a certificate-based digital signature.

## Technology

- HTML/CSS/JavaScript ES modules (current integration uses a browser script shell)
- PDF.js 2.16.105 for viewing and rendering
- PDF-Lib 1.17.1 for supported PDF modifications and page copying
- JSZip 3.10.1 retained for the existing batch workflow
- Tesseract.js 5 for opt-in OCR
- Browser File APIs and Blob downloads

## Security and privacy notes

Local processing means the selected document bytes are processed by the browser for the operations above. It does not mean the whole app is offline: external libraries and OCR language data are downloaded from CDNs. No AI or remote signing service is configured in this build. For sensitive production use, pin and self-host dependencies, add a restrictive Content Security Policy, audit dependencies, and run independent PDF validation/security tests.

## Testing

The JavaScript application shell passes `node --check`. Manual PDF regression testing is still required with representative PDFs (large files, scanned PDFs, encrypted PDFs, malformed files, forms, annotations, embedded fonts and mixed page sizes) and with independent readers such as Adobe Acrobat and PDFium-based viewers. Do not treat a generated file as production-ready until it has been reopened and validated in an independent PDF reader.

## Signing workflows

BMN NEXUS exposes three separate signing destinations:

- **Sign PDF** — draw a signature with mouse/touch/stylus, type a name, or upload a PNG/JPEG signature image; select a page and placement preset; download a new PDF copy. This adds a visible signature mark and is not a certificate-based digital signature.
- **Fill & Sign** — a separate lightweight workflow for placing typed signature marks on a selected page or all pages. It is not yet a complete form-field authoring tool.
- **Batch Signing** — the existing bulk workflow remains isolated and is shown only when Batch Signing is selected.

The Sign PDF action is available in the main navigation, All Tools, the editor quick toolbar, and the editor right-hand Tools panel.

## Validation status

The Sign PDF update has passed JavaScript syntax validation and static checks for route registration, navigation, toolbar visibility and duplicate IDs. A complete browser/device regression suite using a range of real PDFs is still required before production release. Do not treat visible marks as certificate-based signatures or use the visual Redact placeholder to remove confidential content.
