# BMN NEXUS feature matrix — Adobe Acrobat Pro benchmark

Legend: **Working** = implemented in this browser build; **Limited** = implemented with a narrower scope; **Planned** = not yet implemented; **Service/engine required** = needs a specialised engine or backend.

| Adobe-style capability | BMN NEXUS status | Current scope / requirement |
|---|---|---|
| Home, recent files, all tools | Working | Session-only recent file list; persistent library not yet implemented. |
| Multi-document tabs | Working | In-memory browser session tabs. |
| PDF viewer, page thumbnails | Working | PDF.js canvas renderer and thumbnails. |
| Page navigation, zoom, fit width, rotate view | Working | View controls do not alter source bytes. |
| Print and save a copy | Working | Browser print dialog and local download. |
| Merge PDFs | Working | PDF-Lib page copying; selected file order. |
| Create PDF from images | Working | PNG/JPEG to PDF. |
| Export PDF page to image | Working | PNG at selected scale. |
| Organize pages | Working | Rotate, move, extract and delete pages; outputs a new PDF. |
| Dynamic date/status stamps | Working | Visible appearance stamp, not a cryptographic signature. |
| Typed signature mark | Limited | Adds typed text; no certificate-based signing or remote identity verification. |
| Comments / markup | Limited | Flattened visible note; not a threaded collaborative review system. |
| Watermarks | Working | Text watermark. |
| Headers and footers | Working | Basic text placement. |
| Bates numbering | Working | Sequential page labels. |
| OCR | Limited | Tesseract.js page OCR to text; does not yet rebuild a fully searchable PDF. |
| Form field inspection | Limited | Lists existing AcroForm field names. |
| Compare PDFs | Limited | Extracted text token comparison; no visual change overlays. |
| PDF to HTML | Limited | Text extraction only; no exact layout recreation. |
| Compression | Limited | Rewrites PDF; no guarantee of smaller output. |
| Password protection / permissions | Service/engine required | Must integrate a PDF-spec encryption implementation and independently verify. |
| Secure redaction / sanitization | Service/engine required | Must remove underlying objects, content streams and metadata. |
| Edit existing text/images | Planned | Needs content-stream/object editing and font/layout reconstruction. |
| DOCX/XLSX/PPTX conversion | Service/engine required | Needs conversion/reconstruction engines. |
| Remote e-signature requests | Service/backend required | Identity checks, consent, tamper-evident audit trail, notifications and status tracking. |
| Form authoring and auto-detection | Planned | Field placement, validation, calculation, flattening and export. |
| Accessibility remediation / PDF-UA | Service/engine required | Tags, reading order, alternate text and validator. |
| Print preflight | Service/engine required | Fonts, colour profiles, output intent, bleed and transparency. |
| PDF Portfolio | Planned | Embedded-file package and navigation. |
| Action Wizard | Planned | Needs stable action APIs and workflow runner. |
| AI Assistant / PDF Spaces | Service/backend required | Opt-in model access, document-grounded retrieval, citations and privacy controls. |

## Official Adobe reference baseline

The feature benchmark is based on Adobe's official Acrobat product, feature and desktop workspace documentation. Feature availability differs between Acrobat Standard, Pro and Studio and may vary by rollout/plan.

## Additional Acrobat Pro / Acrobat desktop benchmark areas to cover in the complete product

The following are included in the target product specification even where the present local build does not yet implement them:

- **PDF creation:** create from Microsoft Office documents, images, scanned paper, web pages, blank documents and combined source files.
- **Advanced editing:** edit existing text and images in place, font matching, paragraphs and lists, add/replace images, links, crop, resize, page backgrounds, page boxes and document properties.
- **Review and collaboration:** highlights, underline, strikethrough, freehand drawing, shapes, sticky notes, stamps, comments, replies, @mentions, shared reviews, review tracking and comment export/import.
- **Forms:** automatic field detection, text fields, checkboxes, radio buttons, dropdowns, list boxes, buttons, signatures, calculations, required-field validation, distribute forms, response collection and flattening.
- **E-signatures:** fill and sign, reusable signatures/initials, request signatures, multiple recipients, signing order, templates, web forms, bulk send, reminders, status tracking, audit reports and tamper-evident completion certificates.
- **Conversion:** PDF to DOCX, XLSX, PPTX, RTF, JPG, PNG, TIFF and HTML; Office/image/web formats to PDF; preserve layout where technically possible.
- **Protection:** password encryption, permission flags, certificate-based security, redaction, sanitization, metadata removal, trusted identities and signature validation.
- **Document quality:** OCR, searchable PDFs, compression, compare files, accessibility tagging and reading order, PDF/UA checks, print production and preflight.
- **Automation:** Action Wizard sequences, batch actions, watched-folder/server automation where hosted services are later approved.
- **AI / Acrobat Studio benchmark:** AI Assistant Q&A and summaries, source-grounded page citations, PDF Spaces, cross-file research, Read Aloud, generated reports/presentations/podcasts and AI-assisted document actions.
- **Workspace / integrations:** multi-tab document workspace, recent/starred files, cloud storage connectors, share links, access controls, team review and mobile-friendly workflows.

Some capabilities are product-plan-specific in Adobe (for example, PDF Spaces and expanded AI features are associated with Acrobat Studio). BMN NEXUS should treat these as separate optional modules, not imply that they are included in a basic offline PDF editor.


## Signing workflow correction (2026-12-29)

| Tool | Status | Notes |
|---|---|---|
| Sign PDF | Implemented initial local workflow | Draw/type/upload a visible signature, choose page and placement, export signed copy. Not a certificate signature. |
| Fill & Sign | Basic | Typed signature mark; complete form-filling UX still required. |
| Batch Signing | Existing workflow retained | Separate route; bulk documents only. |
| Request e-signatures | Not enabled | Requires identity, consent, audit and secure delivery service. |
