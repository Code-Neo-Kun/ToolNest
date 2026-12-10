export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  categorySlug: string;
  relatedToolSlug: string;
  secondaryToolSlugs?: string[];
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
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Image Optimization",
    categorySlug: "image",
    relatedToolSlug: "image-compressor",
    secondaryToolSlugs: ["image-resizer", "image-cropper", "webp-converter"],
    sections: [
      {
        paragraphs: [
          "Online exam portals, visa applications, bank e-KYC portals, and government job forms frequently reject photos unless they meet exact physical or pixel dimensions (such as 200×150 px, 200×230 px, or 3.5×4.5 cm) while staying under strict file size caps like 20 KB, 50 KB, or 100 KB.",
          "Instead of guessing JPEG quality sliders or uploading sensitive identity documents to remote servers, you can resize dimensions first and compress to an exact KB ceiling locally in your browser."
        ],
      },
      {
        heading: "1. Resize Dimensions Before Compressing File Size",
        paragraphs: [
          "File size is driven primarily by total pixel count. A modern smartphone camera captures 4000×3000 px photos (12 million pixels). Squeezing 12 million pixels down below 30 KB forces heavy macroblock artifacts and blurry text.",
          "Resizing to the portal's required dimensions first lets even high-quality JPEG output stay naturally compact and razor-sharp."
        ],
        bullets: [
          "PAN / e-KYC / DSC photo portals: 200×230 px or 200×150 px at 20–50 KB.",
          "Passport & SSC / UPSC exam uploads: 3.5 cm × 4.5 cm (approx. 413×531 px at 300 DPI).",
          "Signature scans: 140×60 px or 3.5 cm × 1.5 cm under 20 KB on a clean white background.",
          "Blog thumbnails & Open Graph social cards: 1200×630 px under 150 KB.",
        ],
      },
      {
        heading: "2. Choose JPEG or WebP Instead of PNG for Photographs",
        paragraphs: [
          "PNG uses lossless compression, which is ideal for sharp UI screenshots and transparent logos, but poorly suited for camera portraits. Converting photographs to JPEG or WebP allows binary-search quality tuning inside ToolNest's Image Compressor so you hit exact 20 KB, 50 KB, or 100 KB caps in one click.",
        ],
      },
      {
        heading: "3. Batch Resize & Strip Sensitive Metadata",
        paragraphs: [
          "If you are optimizing product galleries or multiple portal documents, pair Batch Image Compressor with the EXIF Viewer / Remover so camera GPS tags, timestamps, and lens serial numbers are stripped automatically before sharing online.",
        ],
      },
    ],
  },
  {
    slug: "why-browser-only-client-side-tools-protect-your-privacy",
    title: "Why Client-Side Browser Tools Are Safer for JSON, PDFs, and Personal Photos",
    description:
      "Understand the security risks of uploading sensitive documents and API payloads to cloud utility websites, and how Canvas, pdf-lib, and WebCrypto eliminate server exposure.",
    date: "August 5, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Security & Privacy",
    categorySlug: "developer",
    relatedToolSlug: "json-formatter",
    secondaryToolSlugs: ["jwt-decoder", "pdf-merge", "exif-viewer"],
    sections: [
      {
        paragraphs: [
          "Every day, developers paste live JWT authentication tokens, SQL queries, and production JSON payloads into random online formatters—while professionals and students upload bank statements, Aadhaar PDFs, and passport portraits into cloud file converters.",
          "On traditional server-based websites, clicking 'Process' transmits your private file or text over HTTPS into a remote cloud bucket, server log, or worker queue outside your control."
        ],
      },
      {
        heading: "Hidden Risks on Upload-Based Utility Sites",
        bullets: [
          "Files sit in temporary remote storage buckets or CDN caches until scheduled cleanup jobs run.",
          "URL-encoded inputs or crash telemetry can inadvertently capture JWTs, emails, or API secrets.",
          "Users must take unverified deletion promises ('wiped after 1 hour') on faith.",
        ],
        paragraphs: [],
      },
      {
        heading: "How Modern Browsers Replace Backend File Servers",
        paragraphs: [
          "Modern browsers ship with hardware-accelerated APIs that match native speed without sending bytes over the wire: HTML5 Canvas / OffscreenCanvas for image scaling and cropping, pdf-lib for PDF merging and compression, WebCrypto for SHA hashing and cryptographic passwords, and client-side ONNX/WASM runtimes for AI background removal.",
          "You can verify ToolNest's zero-upload architecture yourself: open DevTools → Network while resizing an image or decoding a JWT, and confirm zero payload requests leave your machine."
        ],
      },
    ],
  },
  {
    slug: "gst-and-income-tax-calculation-guide-for-india",
    title: "GST & Income Tax Regime Explained: Practical Formulas for Freelancers & Salaried Professionals",
    description:
      "Step-by-step guide to inclusive vs exclusive GST invoice calculation, CGST/SGST splits, and comparing India's Old vs New Income Tax Regimes.",
    date: "August 1, 2026",
    readTime: "6 min read",
    author: "Uddhav Shrimali",
    category: "Finance",
    categorySlug: "finance",
    relatedToolSlug: "gst-calculator",
    secondaryToolSlugs: ["income-tax-calculator", "salary-calculator", "sip-calculator"],
    sections: [
      {
        paragraphs: [
          "Whether you are issuing a freelance consulting invoice or planning annual salary deductions in India, understanding exact GST extraction and comparing tax regimes prevents under-billing and year-end surprises.",
        ],
      },
      {
        heading: "Exclusive vs Inclusive GST Invoice Formulas",
        bullets: [
          "Adding GST (Exclusive): GST Amount = (Base Price × Rate) / 100. Total = Base Price + GST Amount. On ₹10,000 at 18%, GST is ₹1,800 (Total ₹11,800).",
          "Extracting GST (Inclusive): Taxable Value = Total / (1 + Rate / 100). On ₹11,800 inclusive at 18%, base value is ₹10,000 and GST component is ₹1,800.",
          "Intra-state vs Inter-state split: Intra-state bills split 18% GST equally into 9% CGST + 9% SGST; inter-state bills charge 18% IGST.",
        ],
        paragraphs: [],
      },
      {
        heading: "Old vs New Income Tax Regime Breakdown",
        paragraphs: [
          "The New Tax Regime features lower slab rates, a ₹75,000 standard deduction for salaried taxpayers, and minimal documentation. However, if you claim substantial Section 80C investments, HRA rent exemptions, 80D health insurance, and home-loan interest under Section 24(b), the Old Regime can still win.",
          "Use ToolNest's client-side Income Tax Calculator and Salary CTC Breakdown tools to run side-by-side comparisons locally without sharing compensation data with third-party portals."
        ],
      },
    ],
  },
  {
    slug: "merge-split-compress-pdf-without-uploading",
    title: "How to Merge, Split & Compress PDF Documents Without Uploading Private Files",
    description:
      "Combine bank statements, extract pages, reorder resumes, and shrink large PDFs locally in your browser using pdf-lib—without queues, limits, or cloud uploads.",
    date: "July 28, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "PDF Workflows",
    categorySlug: "pdf",
    relatedToolSlug: "pdf-merge",
    secondaryToolSlugs: ["pdf-compressor", "pdf-split", "pdf-organize", "jpg-to-pdf"],
    sections: [
      {
        paragraphs: [
          "Tax filings, loan applications, academic transcripts, and employment contracts almost always come with strict document rules: 'Combine everything into one PDF under 2 MB' or 'Upload pages 3–5 only'.",
          "Handling financial or legal PDFs in an upload-based editor exposes sensitive personal identifiers. Browser-native PDF engines eliminate that risk entirely."
        ],
      },
      {
        heading: "Step-by-Step Client-Side PDF Workflow",
        bullets: [
          "Combine multiple files: Use PDF Merge to drag-and-drop PDFs, reorder pages visually, and assemble a single unified document.",
          "Clean out extra pages: Open PDF Remove Pages or PDF Split to isolate only the required statements or signature sheets.",
          "Fix sideways scans: Rotate landscape scans cleanly in 90° increments without re-encoding crisp vector text.",
          "Meet strict size caps: Run PDF Compressor to strip redundant embedded streams and optimize page objects.",
        ],
        paragraphs: [],
      },
      {
        heading: "Converting Photos of Documents into Clean PDFs",
        paragraphs: [
          "When photographing physical receipts or signed forms, convert images with JPG to PDF after cropping borders neatly with Image Cropper so the final PDF prints cleanly on A4 or Letter paper.",
        ],
      },
    ],
  },
  {
    slug: "decode-jwt-tokens-safely-without-pasting-secrets",
    title: "How JWT Authentication Works & Why You Should Decode Tokens Offline",
    description:
      "Learn the structure of JSON Web Tokens (Header, Payload, Signature), how to inspect claims like exp and aud, and why zero-network decoding protects production sessions.",
    date: "July 24, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Developer Security",
    categorySlug: "developer",
    relatedToolSlug: "jwt-decoder",
    secondaryToolSlugs: ["json-formatter", "base64-encoder", "hash-generator"],
    sections: [
      {
        paragraphs: [
          "A JSON Web Token (JWT) consists of three Base64Url-encoded segments separated by dots: Header.Payload.Signature. Because the Header and Payload are merely encoded—not encrypted—anyone holding the token string can read its claims.",
          "Pasting an active bearer token from staging or production logs into a remote server exposes live session credentials, user IDs, roles, and internal tenant metadata."
        ],
      },
      {
        heading: "Key JWT Claims Developers Inspect Most Often",
        bullets: [
          "iss (Issuer) & sub (Subject): Identifies which auth service minted the token and which user ID owns it.",
          "aud (Audience): Confirms the token is intended for your specific backend API.",
          "exp (Expiration) & iat (Issued At): Unix epoch timestamps showing exactly when the session expires.",
          "alg (Algorithm): Header field (e.g., HS256, RS256, ES256) indicating how servers verify the signature.",
        ],
        paragraphs: [],
      },
      {
        heading: "Verifying Client-Side Safety in Seconds",
        paragraphs: [
          "ToolNest's JWT Decoder parses Base64Url headers and payloads strictly in browser memory, formats timestamps into human-readable UTC/local dates, and never transmits token strings across any API route.",
        ],
      },
    ],
  },
  {
    slug: "regular-expressions-practical-guide-for-developers",
    title: "Regex Cheat Sheet for Web Developers: Practical Patterns & Common Pitfalls",
    description:
      "Master flags, capturing groups, lookaheads, and non-greedy quantifiers with ready-to-test patterns for emails, URLs, slugs, and log parsing.",
    date: "July 20, 2026",
    readTime: "6 min read",
    author: "Uddhav Shrimali",
    category: "Developer Guides",
    categorySlug: "developer",
    relatedToolSlug: "regex-tester",
    secondaryToolSlugs: ["json-formatter", "find-and-replace", "slug-generator"],
    sections: [
      {
        paragraphs: [
          "Regular expressions turn messy text validation, route matching, and bulk log extraction into compact one-liners—when written carefully. Without live visual highlighting of match groups and flags, small mistakes like greedy .* quantifiers silently break production parsers.",
        ],
      },
      {
        heading: "Essential Regex Building Blocks",
        bullets: [
          "Flags: g (global all matches), i (case-insensitive), m (multiline ^ and $ match line boundaries).",
          "Character classes: \\d (digits), \\w (alphanumeric + underscore), \\s (whitespace), and negated [^...].",
          "Lazy vs Greedy: +? and *? stop at the earliest possible match instead of consuming until the last occurrence on a line.",
          "Named capture groups: (?<year>\\d{4}) keeps extraction code self-documenting in JavaScript and TypeScript.",
        ],
        paragraphs: [],
      },
      {
        heading: "Avoiding ReDoS (Catastrophic Backtracking)",
        paragraphs: [
          "Nested quantifiers like (a+)+ on crafted non-matching strings can stall the JavaScript event loop. Always test candidate patterns against edge-case inputs in ToolNest's live Regex Tester before shipping validation rules.",
        ],
      },
    ],
  },
  {
    slug: "technical-seo-checklist-sitemap-robots-open-graph",
    title: "Technical SEO Essentials: Sitemap.xml, Robots.txt, SERP Width & Open Graph Cards",
    description:
      "A concise checklist for making every page indexable and click-worthy with clean XML sitemaps, valid robots directives, pixel-accurate titles, and social link cards.",
    date: "July 16, 2026",
    readTime: "6 min read",
    author: "Uddhav Shrimali",
    category: "SEO Strategy",
    categorySlug: "seo",
    relatedToolSlug: "sitemap-generator",
    secondaryToolSlugs: ["robots-txt-generator", "og-preview", "serp-snippet-preview"],
    sections: [
      {
        paragraphs: [
          "Great content still underperforms if search crawlers miss key routes or search snippets truncate your core benefit mid-sentence. Four lightweight technical checks cover 80% of on-site crawl and CTR wins.",
        ],
      },
      {
        heading: "1. Pair XML Sitemaps with Clean Robots.txt Directives",
        bullets: [
          "Include only canonical, indexable URLs (200 OK) inside sitemap.xml—exclude internal search query URLs or redirects.",
          "Reference your full Sitemap URL inside robots.txt so Googlebot and Bingbot discover updates immediately.",
        ],
        paragraphs: [],
      },
      {
        heading: "2. Optimize Title Pixel Width & Open Graph Cards",
        paragraphs: [
          "Google truncates search titles around 580–600 pixels rather than a fixed character count—wide uppercase letters like 'W' take twice the space of 'i'. Test exact pixel width with Pixel Width Checker and SERP Snippet Preview before publishing.",
          "Pair structured metadata with a crisp 1200×630 Open Graph card previewed via ToolNest's Open Graph Preview tool so links shared on X, LinkedIn, Slack, and WhatsApp earn higher click-through rates."
        ],
      },
    ],
  },
  {
    slug: "strip-exif-metadata-before-sharing-photos-online",
    title: "What Is EXIF Data in Photos—and Why You Should Strip It Before Posting",
    description:
      "Learn how GPS coordinates, device serial numbers, and timestamps hide inside JPEG uploads, and how to inspect and remove EXIF tags in one click.",
    date: "July 12, 2026",
    readTime: "4 min read",
    author: "Uddhav Shrimali",
    category: "Privacy & Images",
    categorySlug: "image",
    relatedToolSlug: "exif-viewer",
    secondaryToolSlugs: ["image-compressor", "webp-converter", "png-to-jpg"],
    sections: [
      {
        paragraphs: [
          "Every photograph captured on a smartphone or DSLR embeds Exchangeable Image File (EXIF) metadata alongside pixels. While social networks often strip portions of metadata upon upload, forums, email attachments, marketplace listings, and direct file hosts frequently preserve it verbatim.",
        ],
      },
      {
        heading: "Sensitive Details Often Embedded in Camera Photos",
        bullets: [
          "Exact GPS latitude, longitude, and altitude—often pinpointing your home or workplace.",
          "Exact date, time, and timezone offset when the photo was taken.",
          "Phone model, lens focal length, camera software version, and shutter/ISO settings.",
        ],
        paragraphs: [],
      },
      {
        heading: "Inspect and Clean Images Locally",
        paragraphs: [
          "Upload any JPEG into ToolNest's EXIF Viewer / Remover to inspect every tag stored in the header and download a clean copy with metadata stripped—all without sending personal photos to remote servers.",
        ],
      },
    ],
  },
  {
    slug: "sip-vs-lumpsum-compounding-math-explained",
    title: "SIP vs Lumpsum Compounding Math: How Step-Up Investing Accelerates Wealth",
    description:
      "Understand how monthly SIP compounding, rupee-cost averaging, and annual step-up increments compare against lumpsum investing over 5, 10, and 20 years.",
    date: "July 8, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Personal Finance",
    categorySlug: "finance",
    relatedToolSlug: "sip-calculator",
    secondaryToolSlugs: ["compound-interest-calculator", "emi-calculator", "roi-calculator"],
    sections: [
      {
        paragraphs: [
          "Systematic Investment Plans (SIPs) automate wealth building by investing a fixed sum monthly into mutual funds, smoothing volatility through rupee-cost averaging.",
        ],
      },
      {
        heading: "Why Time Horizon Dominates Return Rate",
        bullets: [
          "Investing ₹10,000/month at 12% p.a. grows to ~₹23.2 lakh in 10 years (₹12L invested) vs ~₹99.9 lakh in 20 years (₹24L invested).",
          "Adding even a 10% annual Step-Up aligned with salary increments can nearly double final corpus over 15–20 years.",
        ],
        paragraphs: [],
      },
      {
        heading: "Model Scenarios Privately in Your Browser",
        paragraphs: [
          "Use ToolNest's SIP Calculator, Compound Interest Calculator, and EMI Calculator to stress-test interest rates, loan prepayments, and step-up percentages instantly.",
        ],
      },
    ],
  },
  {
    slug: "webp-vs-png-vs-jpg-which-image-format-to-choose",
    title: "WebP vs JPG vs PNG in 2026: Choosing the Fastest Format for Core Web Vitals",
    description:
      "Compare compression efficiency, browser support, transparency handling, and LCP speed impacts across JPEG, PNG, and modern WebP assets.",
    date: "July 4, 2026",
    readTime: "5 min read",
    author: "Uddhav Shrimali",
    category: "Web Performance",
    categorySlug: "image",
    relatedToolSlug: "webp-converter",
    secondaryToolSlugs: ["image-compressor", "png-to-jpg", "favicon-generator"],
    sections: [
      {
        paragraphs: [
          "Images typically represent the largest payload on modern landing pages and directly govern Largest Contentful Paint (LCP). Choosing the right format cuts byte size by 25–70% without visible quality loss.",
        ],
      },
      {
        heading: "Quick Format Decision Matrix",
        bullets: [
          "WebP: Best default for hero banners, blog illustrations, and product thumbnails—supports both lossy/lossless compression and alpha transparency at 25–35% smaller size than JPEG/PNG.",
          "JPG / JPEG: Still required by legacy government portals, exam upload forms, and older desktop tools.",
          "PNG: Best for crisp diagrams, icons, UI screenshots with sharp typography, or master assets before conversion.",
        ],
        paragraphs: [],
      },
      {
        heading: "Convert Formats in One Click",
        paragraphs: [
          "Use ToolNest's WebP Converter, PNG to JPG, JPG to PNG, and Favicon Generator to prepare complete asset sets cleanly in your browser.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
