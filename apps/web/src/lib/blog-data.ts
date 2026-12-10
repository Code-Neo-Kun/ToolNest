export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  relatedToolSlug?: string;
  sections: {
    heading?: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-resize-and-compress-images-to-exact-kb-for-forms",
    title: "How to Resize & Compress Photos to 20KB, 50KB, or 100KB Without Losing Clarity",
    description:
      "A practical guide to resizing passport photos, signatures, and web assets in pixels, cm, or mm and hitting strict KB upload limits directly in your browser.",
    date: "August 10, 2026",
    readTime: "4 min read",
    author: "Uddhav Shrimali",
    category: "Image Optimization",
    relatedToolSlug: "image-compressor",
    sections: [
      {
        paragraphs: [
          "Online exam portals, visa forms, and job applications frequently reject photos unless they match exact dimensions (such as 200×150 px or 3.5×4.5 cm) and stay under strict file size caps like 30 KB, 50 KB, or 100 KB.",
          "Instead of guessing quality percentages or uploading sensitive ID photos to random remote servers, you can resize and hit exact KB targets locally in your browser."
        ],
      },
      {
        heading: "1. Resize to Target Dimensions First",
        paragraphs: [
          "File size is driven primarily by pixel count. A 4000×3000 px phone photo contains 12 million pixels — compressing it down to 30 KB without shrinking dimensions first will destroy sharpness.",
        ],
        bullets: [
          "For e-KYC / DSC applications: 200×150 px or 200×230 px.",
          "For Indian passport & exam forms: 3.5 cm × 4.5 cm (413×531 px at 300 DPI).",
          "For web hero banners & blog thumbnails: 1200×630 px or 1280×720 px.",
        ],
      },
      {
        heading: "2. Use Target File Size Compression (JPG or WebP)",
        paragraphs: [
          "PNG files use lossless compression, which preserves sharp text and transparency but rarely shrinks below 100 KB for photographs. Switching output format to JPEG or WebP lets binary-search quality tuning hit your exact 20 KB or 50 KB cap cleanly.",
        ],
      },
      {
        heading: "3. Keep Sensitive Photos Off Third-Party Servers",
        paragraphs: [
          "ToolNest processes images exclusively via HTML5 Canvas and WebAssembly in your device memory. Your passport photos, signatures, and documents are never transmitted to any backend server.",
        ],
      },
    ],
  },
  {
    slug: "why-browser-only-client-side-tools-protect-your-privacy",
    title: "Why Client-Side Browser Tools Are Safer for JSON, PDFs, and Personal Photos",
    description:
      "Understand the hidden risks of uploading sensitive documents and API payloads to cloud utility websites, and how WebAssembly + WebCrypto eliminate server exposure.",
    date: "August 5, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Security & Privacy",
    relatedToolSlug: "json-formatter",
    sections: [
      {
        paragraphs: [
          "Every day, developers paste JWT authentication tokens, production API responses, and environment secrets into online formatters — while everyday users upload bank PDFs, Aadhaar scans, and passport photos into free converters.",
          "On traditional server-based tool websites, every file or text paste crosses the network and touches someone else's cloud storage and server logs."
        ],
      },
      {
        heading: "What Happens on Server-Based Tool Sites",
        bullets: [
          "Uploaded files wait in temporary buckets or server RAM before conversion.",
          "Access logs or analytics scripts can inadvertently capture query parameters or payloads.",
          "You must trust retention promises ('deleted after X hours') that you cannot verify.",
        ],
        paragraphs: [],
      },
      {
        heading: "How ToolNest Guarantees Zero Uploads",
        paragraphs: [
          "ToolNest executes image resizing (Canvas API), compression (WebAssembly), PDF manipulation (pdf-lib), hashing (WebCrypto), and AI background removal (client-side ONNX Runtime) right inside your browser tab.",
          "You can verify this anytime by opening your browser's Network tab in DevTools while running any tool — zero file payload requests leave your device."
        ],
      },
    ],
  },
  {
    slug: "gst-and-income-tax-calculation-guide-for-india",
    title: "GST & Income Tax Regime Explained: Practical Formulas for Freelancers & Salaried Professionals",
    description:
      "Step-by-step guide to inclusive vs exclusive GST invoice calculation and comparing India's Old vs New Income Tax Regimes.",
    date: "August 1, 2026",
    readTime: "6 min read",
    author: "Uddhav Shrimali",
    category: "Finance",
    relatedToolSlug: "gst-calculator",
    sections: [
      {
        paragraphs: [
          "Whether you are issuing a freelance SaaS invoice or planning annual tax-saving deductions, getting GST and income tax math right avoids costly compliance errors.",
        ],
      },
      {
        heading: "Exclusive vs Inclusive GST Calculation",
        bullets: [
          "Adding GST (Exclusive): GST Amount = (Base Price × Rate) / 100. Total = Base Price + GST Amount.",
          "Extracting GST (Inclusive): Taxable Amount = Total / (1 + Rate / 100). Useful when quoting all-inclusive client retainers.",
          "Standard 18% slab applies to most software development, consulting, and digital services in India.",
        ],
        paragraphs: [],
      },
      {
        heading: "Choosing Between Old and New Tax Regimes",
        paragraphs: [
          "The New Tax Regime offers lower slab rates and a ₹75,000 standard deduction with minimal paperwork, while the Old Regime rewards heavy deductions across Section 80C, 80D, HRA, and home loan interest.",
          "Use ToolNest's free client-side Income Tax Calculator and Salary CTC Breakdown tools to compare both regimes side by side without sharing salary figures online."
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
