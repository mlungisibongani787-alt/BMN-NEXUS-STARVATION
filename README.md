# BMN NEXUS — Starvation

A browser-based PDF workspace starter built by upgrading the supplied PrivateNebulaBatchScan project.

## Phase 1 included

- Existing PDF preview/navigation, page rotation, signature upload/drawing, initials, placement rules, batch processing, ZIP output and audit text scan retained from the supplied project.
- BMN NEXUS branding and supplied logo.
- Dynamic dated status stamp (signer, local date/time, status) applied to every page of the currently selected source PDF.
- Combine multiple PDFs in selected-file order and download the merged result.
- Local file processing for these workflows; no application server upload is implemented.

## Run locally

Because PDF.js uses a worker and browsers restrict some file-origin behaviour, run from a local static server rather than opening `index.html` directly.

```bash
cd BMN-NEXUS
python -m http.server 8080
```

Open http://localhost:8080.

The current starter loads PDF.js, PDF-Lib and JSZip from public CDNs. The PDF data itself is processed in the browser. For an offline/air-gapped deployment, vendor and pin audited library builds locally under `vendor/` and update the script loader.

## Recommended production modular structure

```text
bmn-nexus/
├── index.html
├── assets/
│   └── bmn-nexus-logo.webp
├── css/
│   ├── tokens.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── file-store.js
│   │   ├── pdf-engine.js
│   │   └── download.js
│   ├── viewer/
│   │   ├── viewer.js
│   │   ├── thumbnails.js
│   │   └── tabs.js
│   ├── signing/
│   │   ├── signatures.js
│   │   ├── dated-stamps.js
│   │   └── batch.js
│   ├── pages/
│   │   ├── merge.js
│   │   ├── split.js
│   │   └── organize.js
│   ├── tools/
│   │   ├── annotations.js
│   │   ├── forms.js
│   │   ├── redaction.js
│   │   ├── ocr.js
│   │   └── compression.js
│   └── security/
│       ├── encryption.js
│       └── compare.js
├── vendor/                 # optional self-hosted, pinned libraries
├── tests/
│   ├── pdf-fixtures/
│   └── workflows/
├── README.md
└── CHANGELOG.md
```

## Technology decisions

- **PDF.js:** rendering, text extraction, page navigation and thumbnails.
- **PDF-Lib:** merge, split, page copying, stamping and image/text overlays.
- **JSZip:** batch output archives.
- **Tesseract.js:** browser OCR; ship language data locally if offline use is required.
- **IndexedDB:** larger user presets and working state; avoid storing whole document collections in localStorage.
- **Web Crypto API:** cryptographic primitives. PDF password protection needs a PDF-spec-compatible encryption library, not Web Crypto alone.
- **GitHub Pages / Netlify:** static hosting. No backend is required for the Phase 1 local workflows.

## Roadmap

### Phase 1 — Core workspace
Viewer, local file loading, existing batch signing, dated stamps, merge and reliable downloads.

### Phase 2 — Document organisation
Thumbnail rail, multi-tab workspace, drag-to-reorder merge, split/extract, duplicate/delete pages, per-page rotation, autosave working state.

### Phase 3 — Editing and forms
Text, highlights, notes, drawing, shapes, headers/footers, watermarks, form fill and flatten. Redaction must remove underlying content, not merely paint a black rectangle over it.

### Phase 4 — OCR and optimisation
Tesseract.js OCR, searchable text layer, image-to-PDF, page-to-image export, compression presets and quality controls.

### Phase 5 — Security and intelligence
PDF-standard password encryption, side-by-side comparison, optional AI assistant. Any AI service must be opt-in and clearly disclose when document content leaves the browser.

## Important production notes

1. The existing project is a single HTML file. This starter intentionally preserves that proven engine for the first upgrade; the modular tree above is the recommended refactor target.
2. CDN dependencies require an internet connection. For privacy-sensitive or disconnected environments, self-host pinned dependencies and verify their integrity.
3. Browser-only processing does not automatically guarantee zero persistence: users' browser cache, downloads, crash recovery and extensions are outside the application's control.
4. Digital certificate-based signatures (PAdES), legally validated signing, robust redaction, PDF encryption and high-fidelity compression require dedicated implementation and test suites. The visible Phase 1 stamp is an appearance stamp, not a cryptographic digital signature.
5. Benchmark the stated 200 PDFs/minute on representative documents and hardware before publishing a performance claim.
