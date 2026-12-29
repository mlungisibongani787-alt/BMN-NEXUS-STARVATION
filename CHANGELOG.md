# Changelog

## 2026-12-29 — PDF editor workspace correction

- Replaced the placeholder editor destination with an Adobe-style document workspace: document tabs, toolbar, left page-thumbnail panel, central canvas and right contextual tools.
- Added multi-document tabs, local PDF opening, page navigation, zoom, fit width, view rotation, print and save-a-copy actions.
- Kept the legacy batch-signing engine hidden during normal navigation and available only from the Batch signing destination.
- Implemented local workflows for PDF merge, image-to-PDF, page-to-PNG, page rotate/reorder/extract/delete, dated stamps, typed signature marks, text comments, watermarks, headers/footers, Bates numbering, page OCR, AcroForm field inspection, extracted-text comparison and text-to-HTML export.
- Disabled secure encryption and redaction rather than offering unsafe visual-only imitations.
- Rewrote project documentation to distinguish working features from specialist-engine milestones.

## 2026-12-29 — Dedicated Sign PDF workflow
- Added a separate Sign PDF tool alongside Fill & Sign and Batch Signing.
- Added Sign PDF to the main navigation, editor quick toolbar, All Tools catalogue and editor right-hand Tools panel.
- Added signature creation by drawing with mouse/touch/stylus, typing a name, or uploading PNG/JPEG artwork.
- Added page selection, placement presets and signature sizing; exports a new signed PDF locally.
- Kept the signature-mark workflow distinct from certificate-based digital signatures and remote e-signature requests.
- Static validation: JavaScript syntax, route registration, navigation entry, toolbar entry and duplicate static IDs checked. Full cross-browser PDF regression tests remain outstanding.
