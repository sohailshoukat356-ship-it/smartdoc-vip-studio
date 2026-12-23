import type { Metadata } from "next";
import Link from "next/link";

export const SITE_URL = "https://smartdoc-vip-studio.vercel.app";
export const SITE_NAME = "SmartDoc VIP";
export const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "SmartDoc VIP — Free PDF Tools Online",
};

export type ToolSeo = {
  slug: string;
  name: string;
  title: string;
  description: string;
  help: string;
};

export const TOOLS: ToolSeo[] = [
  {
    slug: "scanner",
    name: "Camera Scanner",
    title: "Camera Scanner Online Free – Scan to PDF | SmartDoc VIP",
    description:
      "Scan documents with your camera or import images and save them as a clear multi-page PDF. Free, no login, no watermark.",
    help: "Use your camera or import gallery images, arrange the pages, then download one PDF. Your images are processed in your browser on this device and are not uploaded to a SmartDoc VIP server.",
  },
  {
    slug: "text-to-pdf",
    name: "Text to PDF",
    title: "Text to PDF Converter Online Free | SmartDoc VIP",
    description:
      "Turn plain text, notes or essays into a clean PDF document in seconds. Free online text to PDF converter by SmartDoc VIP.",
    help: "Paste or type your text, check the preview, and download a clean PDF. This is best for plain notes and essays; complex layouts, tables, and embedded images are not preserved.",
  },
  {
    slug: "word-converter",
    name: "Word ↔ PDF",
    title: "Word to PDF & PDF to Word Converter Free | SmartDoc VIP",
    description:
      "Convert Word (.docx) to PDF, or extract text from PDF into an editable Word file. Free, fast and no sign-up required.",
    help: "Convert a .docx file to PDF, or extract editable text from a PDF into a Word file. PDF-to-Word focuses on the text, so the original layout and formatting may not be preserved exactly.",
  },
  {
    slug: "excel-converter",
    name: "Excel ↔ PDF",
    title: "Excel to PDF & PDF to Excel Converter Free | SmartDoc VIP",
    description:
      "Convert Excel (.xlsx) spreadsheets to PDF tables, or export PDF content to Excel. Free online converter by SmartDoc VIP.",
    help: "Turn an .xlsx spreadsheet into a PDF table, or export PDF content into Excel cells. PDF-to-Excel is a basic text export, so check rows and columns before using the result for important work.",
  },
  {
    slug: "compressor",
    name: "PDF & Image Compressor",
    title: "Compress PDF & Images Online Free | SmartDoc VIP",
    description:
      "Reduce PDF and image file sizes online for free. Shrink large files to KB for email, WhatsApp and online forms.",
    help: "Choose a compression level and upload a PDF or image. PDF pages are rendered as images, so this works best for scanned or image-heavy PDFs and text may no longer be selectable. If the result is not smaller, SmartDoc VIP returns your original file instead.",
  },
  {
    slug: "ocr",
    name: "Image to Text (OCR)",
    title: "Image to Text (OCR) Online Free | SmartDoc VIP",
    description:
      "Extract editable text from scanned documents, photos and screenshots with free online OCR. Copy the text or save it as PDF.",
    help: "Upload a clear photo, scan, or screenshot and SmartDoc VIP will extract editable text that you can copy or save as a PDF. Clear, straight, high-contrast images usually give the most accurate OCR results.",
  },
  {
    slug: "viewer",
    name: "Universal File Editor",
    title: "Online File Editor – Edit PDF, Word & Excel | SmartDoc VIP",
    description:
      "Open, view and edit PDF, Word, Excel and text files in one place, then export your document. Free, no login needed.",
    help: "Open a PDF, Word, Excel, or text file, edit its text in one place, and export the result. This is a plain-text editor, so original document formatting may change in the exported file.",
  },
  {
    slug: "merge",
    name: "Merge PDF & Word",
    title: "Merge PDF & Word Files Online Free | SmartDoc VIP",
    description:
      "Combine multiple PDF or Word (.docx) files into one organized document. Free online merge tool, no watermark.",
    help: "Add multiple PDF files or multiple Word (.docx) files, arrange them in the order you want, and download one combined document. Files are merged in your browser on this device.",
  },
  {
    slug: "pdf-to-ppt",
    name: "PDF to PowerPoint",
    title: "PDF to PowerPoint Converter Online Free | SmartDoc VIP",
    description:
      "Convert PDF pages into an editable PowerPoint (.pptx) presentation online. Free PDF to PPT converter by SmartDoc VIP.",
    help: "Upload a PDF and convert its pages into a PowerPoint (.pptx) presentation. Text and layout extraction can vary by PDF, so review each slide before presenting or sharing it.",
  },
  {
    slug: "ppt-to-pdf",
    name: "PowerPoint to PDF",
    title: "PowerPoint to PDF Converter Online Free | SmartDoc VIP",
    description:
      "Turn PowerPoint (.pptx) presentations into shareable PDF files online. Free PPT to PDF converter, no sign-up.",
    help: "Upload a PowerPoint (.pptx) file and download a shareable PDF version. Complex animations, fonts, and effects may look different in the PDF, so check the result before sending it.",
  },
];

export function getTool(slug: string): ToolSeo {
  const tool = TOOLS.find((item) => item.slug === slug);
  if (!tool) throw new Error(`Unknown tool: ${slug}`);
  return tool;
}

export function toolMetadata(slug: string): Metadata {
  const tool = getTool(slug);
  const path = `/${tool.slug}`;
  return {
    title: { absolute: tool.title },
    description: tool.description,
    alternates: { canonical: path },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.description,
      images: [OG_IMAGE.url],
    },
  };
}

export function ToolFooter({ slug }: { slug: string }) {
  const tool = getTool(slug);
  const others = TOOLS.filter((item) => item.slug !== slug);
  return (
    <footer className="bg-slate-50 px-4 pb-10 pt-2 text-slate-700 sm:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-lg font-extrabold text-slate-900">
          About {tool.name} on {SITE_NAME}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{tool.help}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          SmartDoc VIP tools run in your browser. Your files stay on your device
          and are not uploaded to a SmartDoc VIP server. No login and no watermark.
        </p>
        <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wider text-slate-900">
          Ye tools bhi try karein
        </h3>
        <nav aria-label="More SmartDoc VIP tools" className="mt-3 flex flex-wrap gap-2">
          {others.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/"
            className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            All SmartDoc VIP Tools
          </Link>
        </nav>
      </div>
    </footer>
  );
}
