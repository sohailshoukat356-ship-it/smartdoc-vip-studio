# SmartDoc VIP

SmartDoc VIP is a free, browser-based document tools website:
**https://smartdoc-vip-studio.vercel.app/**

Scan, merge, compress, and convert PDF, Word, Excel, PowerPoint, and image
files without creating an account and without watermarks.

## Tools

- **Camera Scanner** (`/scanner`) — scan with a camera or import images and
  save a multi-page PDF.
- **Text to PDF** (`/text-to-pdf`) — turn plain text, notes, or essays into a
  clean PDF.
- **Word ↔ PDF** (`/word-converter`) — convert `.docx` to PDF, or extract
  editable text from a PDF into a Word file.
- **Excel ↔ PDF** (`/excel-converter`) — convert `.xlsx` spreadsheets to PDF
  tables, or export PDF content to Excel.
- **PDF & Image Compressor** (`/compressor`) — reduce PDF and image file
  sizes for email, WhatsApp, and online forms.
- **Image to Text (OCR)** (`/ocr`) — extract editable text from photos, scans,
  and screenshots.
- **Universal File Editor** (`/viewer`) — open and edit PDF, Word, Excel, and
  text files in one place, then export.
- **Merge PDF & Word** (`/merge`) — combine multiple PDF or `.docx` files into
  one document.
- **PDF to PowerPoint** (`/pdf-to-ppt`) — convert PDF pages into a `.pptx`
  presentation.
- **PowerPoint to PDF** (`/ppt-to-pdf`) — turn `.pptx` presentations into
  shareable PDF files.

## Privacy

SmartDoc VIP tools run in the user's browser. Files are processed on the
user's own device and are not uploaded to a SmartDoc VIP server. No login is
required.

Note: the PDF compressor loads the PDF.js worker from a public CDN, and OCR
may download its language data on first use. The user's documents themselves
are still processed locally in the browser.

## Honest limitations

These tools are intentionally simple and fast, so please check results before
using them for important work:

- **PDF to Word / PDF to Excel** extract text in a basic way. Original layout,
  tables, and formatting may not be preserved exactly.
- **Universal File Editor** is a plain-text editor; exported files may lose
  the original formatting.
- **PDF compression** renders pages as images. It works best for scanned or
  image-heavy PDFs, and text may no longer be selectable afterwards. If a
  compressed result would not be smaller than the original, the original file
  is returned instead.
- **PDF ↔ PowerPoint** conversion quality depends on the source file.
  Animations, fonts, effects, and complex layouts may change.

## Development

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000 in your browser.

Other commands:

```bash
npm run lint
npm run build
```

The site is a static export (`output: "export"` in `next.config.ts`), so
`npm run build` produces a static `out/` directory.

## Deployment

The production site is deployed on Vercel from this repository. Pushing to the
connected production branch triggers a new deployment. The current public URL
is https://smartdoc-vip-studio.vercel.app/ — if a custom domain is added
later, update `SITE_URL` in `app/tool-seo.tsx` so canonical URLs, Open Graph
tags, `sitemap.xml`, and `robots.txt` use the new domain.

## SEO notes

- Brand name everywhere: **SmartDoc VIP**.
- Per-tool titles/descriptions, canonical URLs, and internal-link footers live
  in `app/tool-seo.tsx` and each tool's `app/<tool>/layout.tsx`.
- `app/sitemap.ts` and `app/robots.ts` generate `sitemap.xml` and
  `robots.txt` at build time.
- Do not delete `public/google9c299b1d7146f743.html` or the Google
  verification metadata in `app/layout.tsx`; they verify the site in Google
  Search Console.
