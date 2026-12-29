BMN NEXUS — LOCAL PDF WORKSPACE
================================

This package builds on the supplied Phase 1 project and includes a confirmed PDF-upload code defect fix. It retains the HTML5,
CSS3 and Vanilla JavaScript architecture. It does not replace the original
Batch Signing workflow.

STARTING
--------
1. Extract the complete ZIP.
2. On Windows, double-click Start-BMN-NEXUS.bat. It starts a local server and
   opens http://localhost:8000. Keep the black server window open while using
   the application.
3. Alternatively, open a terminal in this folder and run:
   `python -m http.server 8000`
   Then visit http://localhost:8000.
4. Do not double-click index.html (file://). This app uses JavaScript modules;
   browsers can block module loading from file:// origins. The launcher avoids
   that issue.
5. PDF.js and pdf-lib are loaded from jsDelivr when needed. Internet access is
   required unless you host the pinned libraries locally and update the URLs.

IMPLEMENTED IN THIS BUILD
-------------------------
- Local PDF library using IndexedDB with session-memory fallback.
- Open PDF, drag-and-drop, recent files, starred files and local reopen.
- PDF viewing, page navigation, thumbnails, zoom, fit-width, view rotation,
  printing, original download and text search.
- Combine multiple PDFs in selected order.
- Create PDF from text and JPG/PNG images.
- Organize pages: extract page ranges, delete page ranges, rotate all pages,
  and reorder all pages.
- Add text watermarks.
- Add headers, footers and page numbers.
- Add sequential Bates identifiers.
- Download processed PDFs or save them into the local workspace.
- Hash routing, browser Back/Forward, refresh restoration, active navigation,
  unsaved-change guard API and double-click suppression.
- Original Batch Signing HTML retained byte-for-byte.

IMPORTANT LIMITATIONS
--------------------
This is a substantial functional build, but it is NOT yet an Adobe Acrobat Pro
replacement and must not be described as a complete implementation of every
requested capability. The following specialist features are not implemented
in this build: arbitrary in-place editing of existing PDF text, OCR, PDF to
Word/Excel/PowerPoint conversion, true secure redaction, PDF password
encryption/permissions, certificate-based PAdES signatures, remote e-signature
delivery, cloud accounts/sharing, collaboration/version history, full form
authoring, PDF/A validation/conversion, accessibility tagging, advanced
compression, document comparison and AI document Q&A. These require additional
engines, a secure backend, external services, or specialist validation.

LOCAL PRIVACY
-------------
PDF files selected for these operations are processed in the browser. They
are not uploaded by this app. The PDF.js and pdf-lib JavaScript libraries are
fetched from jsDelivr; only the library code is fetched, not the user's PDF.
Saved documents are stored in this browser's IndexedDB and may be removed by
browser data-clearing. Do not use a shared/public computer for confidential
documents. No cloud account, remote sharing or server-side access control is
provided by this build.

BATCH SIGNING PRESERVATION
--------------------------
The original standalone file remains at:
tools/batch-signing/batch-signing.html
Its SHA-256 is:
7e7343dceed8c031cf999ef59d6ea189f474ac5726473cbc8e1a3d912c2b9c16

TESTING
-------
See TEST-REPORT.txt for the exact checks performed and limitations.
