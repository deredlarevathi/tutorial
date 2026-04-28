/* ===========================
   DevLearn — script.js
   All tutorial content + navigation logic
=========================== */

// ===========================
// DATA: All pages & topics
// ===========================
const TOPICS = [
  // HTML
  { id: "html-intro", section: "html", label: "Introduction", cat: "HTML" },
  { id: "html-tags", section: "html", label: "Basic Tags", cat: "HTML" },
  { id: "html-attributes", section: "html", label: "Attributes", cat: "HTML" },
  {
    id: "html-headings",
    section: "html",
    label: "Headings & Paragraphs",
    cat: "HTML",
  },
  { id: "html-links", section: "html", label: "Links & Images", cat: "HTML" },
  { id: "html-lists", section: "html", label: "Lists", cat: "HTML" },
  { id: "html-tables", section: "html", label: "Tables", cat: "HTML" },
  { id: "html-forms", section: "html", label: "Forms", cat: "HTML" },
  { id: "html-semantic", section: "html", label: "Semantic Tags", cat: "HTML" },
  { id: "html-media", section: "html", label: "Media", cat: "HTML" },
  // CSS
  { id: "css-intro", section: "css", label: "Introduction", cat: "CSS" },
  { id: "css-selectors", section: "css", label: "Selectors", cat: "CSS" },
  {
    id: "css-colors",
    section: "css",
    label: "Colors & Background",
    cat: "CSS",
  },
  { id: "css-boxmodel", section: "css", label: "Box Model", cat: "CSS" },
  { id: "css-flexbox", section: "css", label: "Flexbox", cat: "CSS" },
  { id: "css-grid", section: "css", label: "Grid", cat: "CSS" },
  { id: "css-positioning", section: "css", label: "Positioning", cat: "CSS" },
  { id: "css-animations", section: "css", label: "Animations", cat: "CSS" },
  {
    id: "css-responsive",
    section: "css",
    label: "Responsive Design",
    cat: "CSS",
  },
  // Bootstrap
  { id: "bs-intro", section: "bs", label: "Introduction", cat: "Bootstrap" },
  { id: "bs-grid", section: "bs", label: "Grid System", cat: "Bootstrap" },
  { id: "bs-navbar", section: "bs", label: "Navbar", cat: "Bootstrap" },
  { id: "bs-buttons", section: "bs", label: "Buttons", cat: "Bootstrap" },
  { id: "bs-cards", section: "bs", label: "Cards", cat: "Bootstrap" },
  { id: "bs-forms", section: "bs", label: "Forms", cat: "Bootstrap" },
  { id: "bs-modals", section: "bs", label: "Modals", cat: "Bootstrap" },
  { id: "bs-utilities", section: "bs", label: "Utilities", cat: "Bootstrap" },
  // JS
  { id: "js-intro", section: "js", label: "Introduction", cat: "JavaScript" },
  { id: "js-variables", section: "js", label: "Variables", cat: "JavaScript" },
  { id: "js-datatypes", section: "js", label: "Data Types", cat: "JavaScript" },
  { id: "js-operators", section: "js", label: "Operators", cat: "JavaScript" },
  { id: "js-functions", section: "js", label: "Functions", cat: "JavaScript" },
  {
    id: "js-arrays",
    section: "js",
    label: "Arrays & Objects",
    cat: "JavaScript",
  },
  { id: "js-dom", section: "js", label: "DOM Manipulation", cat: "JavaScript" },
  { id: "js-events", section: "js", label: "Events", cat: "JavaScript" },
  { id: "js-es6", section: "js", label: "ES6 Features", cat: "JavaScript" },
  { id: "js-async", section: "js", label: "Async/Await", cat: "JavaScript" },
];

let currentPageId = "home";

// ===========================
// HELPERS
// ===========================
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function codeBlock(lang, code, tryCode) {
  const id = "cb" + Math.random().toString(36).slice(2, 7);
  const tryBtn =
    tryCode !== undefined
      ? `<button class="try-btn" onclick="openTryIt(${JSON.stringify(tryCode || code)})"><i class="bi bi-play-fill"></i> Try it</button>`
      : `<button class="try-btn" onclick="openTryIt(${JSON.stringify(code)})"><i class="bi bi-play-fill"></i> Try it</button>`;
  return `
<div class="code-block">
  <div class="code-block-header">
    <span class="code-lang">${lang}</span>
    <div class="code-actions">
      <button class="copy-btn" id="${id}" onclick="copyCode(this, ${JSON.stringify(code)})"><i class="bi bi-clipboard"></i> Copy</button>
      ${tryBtn}
    </div>
  </div>
  <pre>${esc(code)}</pre>
</div>`;
}

function outputPreview(html) {
  return `
<div class="output-preview">
  <div class="output-label"><i class="bi bi-display"></i> Output</div>
  <div class="output-body">${html}</div>
</div>`;
}

function tHead(title, tag, desc) {
  const tagClass = {
    HTML: "tag-html",
    CSS: "tag-css",
    Bootstrap: "tag-bs",
    JavaScript: "tag-js",
  };
  return `
<div class="tutorial-header">
  <div class="tutorial-breadcrumb">
    <a href="#" onclick="loadPage('home')">Home</a>
    <i class="bi bi-chevron-right" style="font-size:10px;"></i>
    <span>${tag}</span>
    <i class="bi bi-chevron-right" style="font-size:10px;"></i>
    <span>${title}</span>
  </div>
  <div class="tutorial-tag ${tagClass[tag]}">${tag}</div>
  <h1 class="tutorial-title">${title}</h1>
  <p class="tutorial-desc">${desc}</p>
</div>
<div class="prose">`;
}

// ===========================
// PAGE CONTENT DEFINITIONS
// ===========================
const PAGES = {};

// ---- HOME ----
PAGES["home"] = () => `
<div class="home-hero">
  <div class="home-badge"><i class="bi bi-stars"></i> Free Web Dev Tutorials</div>
  <h1 class="home-title">Learn Web Development<br><span>the smart way.</span></h1>
  <p class="home-subtitle">Master HTML, CSS, Bootstrap, and JavaScript with clear explanations, live code examples, and interactive editors. Built for beginners and practitioners alike.</p>
  <div class="home-cta-group">
    <a href="#" class="btn-start" onclick="loadPage('html-intro')"><i class="bi bi-play-fill"></i> Start Learning HTML</a>
    <a href="#" class="btn-outline" onclick="loadPage('js-intro')"><i class="bi bi-lightning-fill"></i> Jump to JavaScript</a>
  </div>
</div>

<h2 class="home-section-title">Choose a Track</h2>
<div class="section-grid">
  <a href="#" class="section-card html-card" onclick="loadPage('html-intro')">
    <span class="card-emoji">📄</span>
    <div class="card-label">HTML</div>
    <div class="card-count">10 topics</div>
  </a>
  <a href="#" class="section-card css-card" onclick="loadPage('css-intro')">
    <span class="card-emoji">🎨</span>
    <div class="card-label">CSS</div>
    <div class="card-count">9 topics</div>
  </a>
  <a href="#" class="section-card bs-card" onclick="loadPage('bs-intro')">
    <span class="card-emoji">🅱️</span>
    <div class="card-label">Bootstrap</div>
    <div class="card-count">8 topics</div>
  </a>
  <a href="#" class="section-card js-card" onclick="loadPage('js-intro')">
    <span class="card-emoji">⚡</span>
    <div class="card-label">JavaScript</div>
    <div class="card-count">10 topics</div>
  </a>
</div>

<h2 class="home-section-title">All Topics</h2>
<div class="topics-grid">
  <div class="topics-col html">
    <h3>📄 HTML</h3>
    <ul class="topic-chip-list">
      ${TOPICS.filter((t) => t.section === "html")
        .map(
          (t) =>
            `<li><a href="#" class="topic-chip" onclick="loadPage('${t.id}')">${t.label}</a></li>`,
        )
        .join("")}
    </ul>
  </div>
  <div class="topics-col css">
    <h3>🎨 CSS</h3>
    <ul class="topic-chip-list">
      ${TOPICS.filter((t) => t.section === "css")
        .map(
          (t) =>
            `<li><a href="#" class="topic-chip" onclick="loadPage('${t.id}')">${t.label}</a></li>`,
        )
        .join("")}
    </ul>
  </div>
  <div class="topics-col bs">
    <h3>🅱️ Bootstrap</h3>
    <ul class="topic-chip-list">
      ${TOPICS.filter((t) => t.section === "bs")
        .map(
          (t) =>
            `<li><a href="#" class="topic-chip" onclick="loadPage('${t.id}')">${t.label}</a></li>`,
        )
        .join("")}
    </ul>
  </div>
  <div class="topics-col js">
    <h3>⚡ JavaScript</h3>
    <ul class="topic-chip-list">
      ${TOPICS.filter((t) => t.section === "js")
        .map(
          (t) =>
            `<li><a href="#" class="topic-chip" onclick="loadPage('${t.id}')">${t.label}</a></li>`,
        )
        .join("")}
    </ul>
  </div>
</div>
`;

// ===========================
// HTML PAGES
// ===========================

PAGES["html-intro"] = () =>
  tHead(
    "HTML Introduction",
    "HTML",
    "HTML (HyperText Markup Language) is the foundation of every web page. It structures content using elements called tags.",
  ) +
  `
<h2>What is HTML?</h2>
<p>HTML stands for <strong>HyperText Markup Language</strong>. It is the standard language for creating web pages. Every website you visit is built using HTML, and browsers read HTML to display content on screen.</p>
<div class="info-box"><i class="bi bi-info-circle-fill"></i> <span>HTML is <strong>not</strong> a programming language — it's a <em>markup language</em> that describes structure and meaning.</span></div>

<h2>Basic HTML Document Structure</h2>
<p>Every HTML file has the same skeleton:</p>
${codeBlock(
  "HTML",
  `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, World!</h1>
    <p>Welcome to my first web page!</p>
  </body>
</html>`,
)}
${outputPreview('<h1 style="font-size:22px;margin:0 0 8px;">Hello, World!</h1><p style="margin:0;color:#555;">Welcome to my first web page!</p>')}

<h2>Key Parts Explained</h2>
<table class="prop-table">
  <thead><tr><th>Tag</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>&lt;!DOCTYPE html&gt;</code></td><td>Tells the browser this is an HTML5 document</td></tr>
    <tr><td><code>&lt;html&gt;</code></td><td>Root element — wraps all content</td></tr>
    <tr><td><code>&lt;head&gt;</code></td><td>Metadata, title, CSS links (not visible)</td></tr>
    <tr><td><code>&lt;title&gt;</code></td><td>Tab title shown in browser</td></tr>
    <tr><td><code>&lt;body&gt;</code></td><td>All visible page content goes here</td></tr>
  </tbody>
</table>

<div class="tip-box"><i class="bi bi-lightbulb-fill"></i> <span>Save your file as <code>index.html</code> and open it in any browser — no server needed!</span></div>
</div>`;

PAGES["html-tags"] = () =>
  tHead(
    "Basic Tags",
    "HTML",
    "HTML elements (tags) give structure and meaning to content. Learn the most commonly used tags.",
  ) +
  `
<h2>HTML Elements</h2>
<p>An HTML element consists of a <strong>start tag</strong>, content, and an <strong>end tag</strong>. Some elements are self-closing.</p>
${codeBlock(
  "HTML",
  `<!-- This is an HTML comment -->
<h1>This is a Heading</h1>
<p>This is a paragraph.</p>
<strong>Bold text</strong>
<em>Italic text</em>
<br> <!-- Line break — self-closing -->
<hr> <!-- Horizontal rule — self-closing -->
<span>Inline text container</span>
<div>Block-level container</div>`,
)}

<h2>Common Tags Reference</h2>
<table class="prop-table">
  <thead><tr><th>Tag</th><th>Type</th><th>Description</th></tr></thead>
  <tbody>
    <tr><td><code>&lt;h1&gt;–&lt;h6&gt;</code></td><td>Block</td><td>Headings (h1 is largest)</td></tr>
    <tr><td><code>&lt;p&gt;</code></td><td>Block</td><td>Paragraph</td></tr>
    <tr><td><code>&lt;div&gt;</code></td><td>Block</td><td>Generic container</td></tr>
    <tr><td><code>&lt;span&gt;</code></td><td>Inline</td><td>Inline container</td></tr>
    <tr><td><code>&lt;strong&gt;</code></td><td>Inline</td><td>Bold (important)</td></tr>
    <tr><td><code>&lt;em&gt;</code></td><td>Inline</td><td>Italic (emphasis)</td></tr>
    <tr><td><code>&lt;br&gt;</code></td><td>Self-close</td><td>Line break</td></tr>
    <tr><td><code>&lt;hr&gt;</code></td><td>Self-close</td><td>Horizontal divider</td></tr>
  </tbody>
</table>

${outputPreview(`<h1 style="font-size:20px;margin:0 0 6px;">Main Heading (h1)</h1>
<h2 style="font-size:16px;margin:0 0 6px;">Sub Heading (h2)</h2>
<p style="margin:0 0 8px;">A paragraph with <strong>bold</strong> and <em>italic</em> text.</p>
<hr style="margin:10px 0;">
<span style="background:#e0f2fe;padding:2px 8px;border-radius:4px;">I'm a span</span>`)}

<div class="tip-box"><i class="bi bi-lightbulb-fill"></i> <span>Use <code>&lt;div&gt;</code> for layout blocks and <code>&lt;span&gt;</code> for styling small pieces of inline text.</span></div>
</div>`;

PAGES["html-attributes"] = () =>
  tHead(
    "Attributes",
    "HTML",
    "Attributes add extra information to HTML elements. They are written inside the opening tag.",
  ) +
  `
<h2>What are Attributes?</h2>
<p>Attributes modify HTML elements. They are written as <code>name="value"</code> pairs inside the start tag.</p>
${codeBlock(
  "HTML",
  `<!-- class and id are the most common -->
<p class="intro" id="main-para">Hello!</p>

<!-- style applies inline CSS -->
<p style="color: red; font-size: 18px;">Red text</p>

<!-- title shows tooltip on hover -->
<p title="This is a tooltip">Hover over me</p>

<!-- href for links -->
<a href="https://google.com" target="_blank">Open Google</a>

<!-- src and alt for images -->
<img src="photo.jpg" alt="A beautiful photo" width="300">`,
)}

<h2>Global Attributes (work on any tag)</h2>
<table class="prop-table">
  <thead><tr><th>Attribute</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>id</code></td><td>Unique identifier for one element</td></tr>
    <tr><td><code>class</code></td><td>Reusable group name (used by CSS/JS)</td></tr>
    <tr><td><code>style</code></td><td>Inline CSS styles</td></tr>
    <tr><td><code>title</code></td><td>Tooltip text on hover</td></tr>
    <tr><td><code>hidden</code></td><td>Hides the element</td></tr>
    <tr><td><code>data-*</code></td><td>Custom data attributes</td></tr>
  </tbody>
</table>

${outputPreview(`<p style="background:#eff6ff;padding:10px;border-radius:6px;" title="I have a title attribute!">
  Hover over me to see a tooltip! I also have <strong>class</strong>, <strong>id</strong>, and <strong>style</strong> attributes.
</p>
<a href="#" style="color:#2563eb;">A link with href</a>`)}
</div>`;

PAGES["html-headings"] = () =>
  tHead(
    "Headings & Paragraphs",
    "HTML",
    "Headings and paragraphs are the building blocks of text content on the web.",
  ) +
  `
<h2>Heading Tags (h1 – h6)</h2>
<p>There are six levels of headings. <code>&lt;h1&gt;</code> is the most important (used once per page) and <code>&lt;h6&gt;</code> is the least.</p>
${codeBlock(
  "HTML",
  `<h1>Heading 1 — Page Title</h1>
<h2>Heading 2 — Section Title</h2>
<h3>Heading 3 — Sub-section</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6 — Smallest</h6>`,
)}
${outputPreview(`<h1 style="font-size:28px;margin:0 0 4px;">Heading 1</h1><h2 style="font-size:22px;margin:0 0 4px;">Heading 2</h2><h3 style="font-size:18px;margin:0 0 4px;">Heading 3</h3><h4 style="font-size:16px;margin:0 0 4px;">Heading 4</h4><h5 style="font-size:14px;margin:0 0 4px;">Heading 5</h5><h6 style="font-size:12px;margin:0;">Heading 6</h6>`)}

<h2>Paragraphs</h2>
<p>Paragraphs are created with <code>&lt;p&gt;</code>. Browsers automatically add space above and below them.</p>
${codeBlock(
  "HTML",
  `<p>This is the first paragraph. It contains some text.</p>
<p>This is the second paragraph.</p>
<p>
  Extra spaces and
  line breaks in HTML code
  are ignored by the browser.
</p>`,
)}

<h2>Text Formatting</h2>
${codeBlock(
  "HTML",
  `<p>
  <strong>Bold text</strong> for important content.<br>
  <em>Italic text</em> for emphasis.<br>
  <u>Underlined text</u>.<br>
  <mark>Highlighted text</mark>.<br>
  H<sub>2</sub>O (subscript) — E=mc<sup>2</sup> (superscript)<br>
  <del>Deleted text</del> and <ins>inserted text</ins>.
</p>`,
)}
${outputPreview(`<p><strong>Bold text</strong> for important content.<br>
<em>Italic text</em> for emphasis.<br>
<mark>Highlighted text</mark>.<br>
H<sub>2</sub>O and E=mc<sup>2</sup><br>
<del>Deleted</del> and <ins>inserted</ins>.</p>`)}
</div>`;

PAGES["html-links"] = () =>
  tHead(
    "Links & Images",
    "HTML",
    "Learn how to add hyperlinks and images to your web pages.",
  ) +
  `
<h2>Hyperlinks — &lt;a&gt;</h2>
<p>The <code>&lt;a&gt;</code> (anchor) tag creates links. The <code>href</code> attribute specifies the destination.</p>
${codeBlock(
  "HTML",
  `<!-- External link -->
<a href="https://google.com">Visit Google</a>

<!-- Open in new tab -->
<a href="https://google.com" target="_blank" rel="noopener">Google (new tab)</a>

<!-- Link to another page -->
<a href="about.html">About Us</a>

<!-- Link to section on same page -->
<a href="#section2">Jump to Section 2</a>

<!-- Email link -->
<a href="mailto:you@email.com">Send Email</a>

<!-- Phone link -->
<a href="tel:+919999999999">Call Us</a>

<!-- Button-style link -->
<a href="https://example.com" style="background:#2563eb;color:white;padding:8px 16px;border-radius:6px;text-decoration:none;">Click Me</a>`,
)}

<h2>Images — &lt;img&gt;</h2>
<p>The <code>&lt;img&gt;</code> tag embeds images. Always include an <code>alt</code> attribute for accessibility.</p>
${codeBlock(
  "HTML",
  `<!-- Basic image -->
<img src="photo.jpg" alt="Description of image">

<!-- With width and height -->
<img src="logo.png" alt="Company Logo" width="200" height="100">

<!-- Image as link -->
<a href="https://example.com">
  <img src="banner.jpg" alt="Click banner">
</a>

<!-- Placeholder image from online service -->
<img src="https://picsum.photos/300/200" alt="Random photo">`,
)}
${outputPreview(`<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
  <img src="https://picsum.photos/160/100" alt="sample" style="border-radius:6px;">
  <div>
    <p style="margin:0 0 8px;"><strong>Image with caption</strong></p>
    <p style="margin:0;font-size:13px;color:#555;">Images can be any size and linked to pages.</p>
    <a href="#" style="background:#2563eb;color:white;padding:6px 14px;border-radius:5px;text-decoration:none;font-size:13px;display:inline-block;margin-top:8px;">Linked button</a>
  </div>
</div>`)}

<div class="warn-box"><i class="bi bi-exclamation-triangle-fill"></i> <span>Always include the <code>alt</code> attribute on images. It's important for accessibility and SEO.</span></div>
</div>`;

PAGES["html-lists"] = () =>
  tHead(
    "Lists",
    "HTML",
    "HTML supports three types of lists: unordered, ordered, and description lists.",
  ) +
  `
<h2>Unordered Lists</h2>
<p>An unordered list uses <code>&lt;ul&gt;</code> with bullet points. Each item uses <code>&lt;li&gt;</code>.</p>
${codeBlock(
  "HTML",
  `<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Nested list -->
<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
    </ul>
  </li>
  <li>Backend</li>
</ul>`,
)}

<h2>Ordered Lists</h2>
<p>An ordered list uses <code>&lt;ol&gt;</code> with numbers by default.</p>
${codeBlock(
  "HTML",
  `<ol>
  <li>Plan the website</li>
  <li>Write the HTML</li>
  <li>Add CSS styling</li>
  <li>Add JavaScript</li>
</ol>

<!-- Start from a different number -->
<ol start="5">
  <li>Step five</li>
  <li>Step six</li>
</ol>`,
)}

<h2>Description Lists</h2>
${codeBlock(
  "HTML",
  `<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — structures content</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets — styles content</dd>
</dl>`,
)}

${outputPreview(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
  <div>
    <strong>Unordered:</strong>
    <ul style="margin:6px 0 0 0;"><li>HTML</li><li>CSS</li><li>JavaScript</li></ul>
  </div>
  <div>
    <strong>Ordered:</strong>
    <ol style="margin:6px 0 0 0;"><li>Plan</li><li>Code</li><li>Deploy</li></ol>
  </div>
</div>`)}
</div>`;

PAGES["html-tables"] = () =>
  tHead(
    "Tables",
    "HTML",
    "HTML tables organize data in rows and columns using tr, th, and td elements.",
  ) +
  `
<h2>Basic Table Structure</h2>
${codeBlock(
  "HTML",
  `<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>City</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Alice</td>
      <td>24</td>
      <td>Hyderabad</td>
    </tr>
    <tr>
      <td>Bob</td>
      <td>30</td>
      <td>Chennai</td>
    </tr>
  </tbody>
</table>`,
)}
${outputPreview(`<table style="border-collapse:collapse;width:100%;">
  <thead><tr style="background:#f1f5f9;">
    <th style="padding:8px 12px;border:1px solid #e2e8f0;text-align:left;">Name</th>
    <th style="padding:8px 12px;border:1px solid #e2e8f0;text-align:left;">Age</th>
    <th style="padding:8px 12px;border:1px solid #e2e8f0;text-align:left;">City</th>
  </tr></thead>
  <tbody>
    <tr><td style="padding:8px 12px;border:1px solid #e2e8f0;">Alice</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">24</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">Hyderabad</td></tr>
    <tr><td style="padding:8px 12px;border:1px solid #e2e8f0;">Bob</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">30</td><td style="padding:8px 12px;border:1px solid #e2e8f0;">Chennai</td></tr>
  </tbody>
</table>`)}

<h2>Spanning Rows & Columns</h2>
${codeBlock(
  "HTML",
  `<table border="1">
  <tr>
    <td colspan="2">Merged across 2 columns</td>
    <td>Normal</td>
  </tr>
  <tr>
    <td rowspan="2">Spans 2 rows</td>
    <td>Row 2 Col 2</td>
    <td>Row 2 Col 3</td>
  </tr>
  <tr>
    <td>Row 3 Col 2</td>
    <td>Row 3 Col 3</td>
  </tr>
</table>`,
)}
<div class="tip-box"><i class="bi bi-lightbulb-fill"></i> <span>Use CSS to style tables — <code>border-collapse: collapse</code> removes double borders.</span></div>
</div>`;

PAGES["html-forms"] = () =>
  tHead(
    "Forms",
    "HTML",
    "Forms collect user input such as text, passwords, selections, and file uploads.",
  ) +
  `
<h2>Form Elements</h2>
${codeBlock(
  "HTML",
  `<form action="/submit" method="POST">

  <!-- Text input -->
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" placeholder="Your name" required>

  <!-- Email -->
  <input type="email" name="email" placeholder="Email">

  <!-- Password -->
  <input type="password" name="pwd" placeholder="Password">

  <!-- Number -->
  <input type="number" name="age" min="1" max="120">

  <!-- Radio buttons -->
  <input type="radio" name="gender" value="male" id="male">
  <label for="male">Male</label>
  <input type="radio" name="gender" value="female" id="female">
  <label for="female">Female</label>

  <!-- Checkbox -->
  <input type="checkbox" id="agree" name="agree">
  <label for="agree">I agree to terms</label>

  <!-- Dropdown -->
  <select name="city">
    <option value="">Select city</option>
    <option value="hyd">Hyderabad</option>
    <option value="mum">Mumbai</option>
  </select>

  <!-- Textarea -->
  <textarea name="message" rows="4" placeholder="Your message..."></textarea>

  <!-- Submit button -->
  <button type="submit">Submit</button>
</form>`,
)}
${outputPreview(`<form style="display:flex;flex-direction:column;gap:10px;max-width:320px;" onsubmit="return false;">
  <input type="text" placeholder="Your name" style="padding:8px 10px;border:1px solid #d1d5db;border-radius:6px;">
  <input type="email" placeholder="Email address" style="padding:8px 10px;border:1px solid #d1d5db;border-radius:6px;">
  <select style="padding:8px 10px;border:1px solid #d1d5db;border-radius:6px;">
    <option>Select city</option><option>Hyderabad</option><option>Mumbai</option>
  </select>
  <textarea rows="3" placeholder="Your message..." style="padding:8px 10px;border:1px solid #d1d5db;border-radius:6px;resize:vertical;"></textarea>
  <button style="background:#2563eb;color:white;border:none;padding:9px;border-radius:6px;cursor:pointer;">Submit</button>
</form>`)}
</div>`;

PAGES["html-semantic"] = () =>
  tHead(
    "Semantic Tags",
    "HTML",
    "Semantic tags describe the meaning of content, improving accessibility and SEO.",
  ) +
  `
<h2>What are Semantic Tags?</h2>
<p>Before HTML5, developers used <code>&lt;div&gt;</code> for everything. Semantic tags replaced these with meaningful names that describe their role.</p>
${codeBlock(
  "HTML",
  `<!DOCTYPE html>
<html>
<body>

  <header>
    <nav>
      <a href="/">Home</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main>
    <article>
      <h1>Article Title</h1>
      <section>
        <h2>Introduction</h2>
        <p>Article content here...</p>
      </section>
    </article>

    <aside>
      <h3>Related Links</h3>
      <ul><li><a href="#">Link 1</a></li></ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 My Website</p>
  </footer>

</body>
</html>`,
)}

<h2>Semantic Tag Reference</h2>
<table class="prop-table">
  <thead><tr><th>Tag</th><th>Purpose</th></tr></thead>
  <tbody>
    <tr><td><code>&lt;header&gt;</code></td><td>Top section with logo/nav</td></tr>
    <tr><td><code>&lt;nav&gt;</code></td><td>Navigation links</td></tr>
    <tr><td><code>&lt;main&gt;</code></td><td>Main unique content (only one per page)</td></tr>
    <tr><td><code>&lt;article&gt;</code></td><td>Self-contained content (blog post, news)</td></tr>
    <tr><td><code>&lt;section&gt;</code></td><td>Thematic group of content</td></tr>
    <tr><td><code>&lt;aside&gt;</code></td><td>Sidebar / secondary content</td></tr>
    <tr><td><code>&lt;footer&gt;</code></td><td>Bottom section with info/links</td></tr>
    <tr><td><code>&lt;figure&gt;</code></td><td>Self-contained media with caption</td></tr>
  </tbody>
</table>
<div class="info-box"><i class="bi bi-info-circle-fill"></i> <span>Search engines like Google read semantic tags to understand your page structure — use them properly for better SEO!</span></div>
</div>`;

PAGES["html-media"] = () =>
  tHead(
    "Media",
    "HTML",
    "HTML5 introduced native audio and video support without plugins.",
  ) +
  `
<h2>Audio</h2>
${codeBlock(
  "HTML",
  `<audio controls>
  <source src="music.mp3" type="audio/mpeg">
  <source src="music.ogg" type="audio/ogg">
  Your browser does not support the audio element.
</audio>

<!-- Autoplay and loop -->
<audio controls autoplay loop>
  <source src="bg-music.mp3" type="audio/mpeg">
</audio>`,
)}

<h2>Video</h2>
${codeBlock(
  "HTML",
  `<video controls width="400" poster="thumbnail.jpg">
  <source src="movie.mp4" type="video/mp4">
  <source src="movie.webm" type="video/webm">
  Your browser does not support video.
</video>

<!-- Responsive video wrapper -->
<div style="position: relative; padding-bottom: 56.25%; height: 0;">
  <iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    style="position:absolute;top:0;left:0;width:100%;height:100%;"
    allowfullscreen>
  </iframe>
</div>`,
)}

<h2>Common Attributes</h2>
<table class="prop-table">
  <thead><tr><th>Attribute</th><th>Effect</th></tr></thead>
  <tbody>
    <tr><td><code>controls</code></td><td>Shows play/pause/volume UI</td></tr>
    <tr><td><code>autoplay</code></td><td>Starts playing automatically</td></tr>
    <tr><td><code>loop</code></td><td>Repeats when finished</td></tr>
    <tr><td><code>muted</code></td><td>Starts muted (required for autoplay)</td></tr>
    <tr><td><code>poster</code></td><td>Thumbnail image before video plays</td></tr>
    <tr><td><code>preload</code></td><td>How to preload (auto/metadata/none)</td></tr>
  </tbody>
</table>
</div>`;

// ===========================
// CSS PAGES
// ===========================

PAGES["css-intro"] = () =>
  tHead(
    "CSS Introduction",
    "CSS",
    "CSS (Cascading Style Sheets) controls the visual appearance of HTML elements — colors, fonts, layouts, and more.",
  ) +
  `
<h2>What is CSS?</h2>
<p>CSS stands for <strong>Cascading Style Sheets</strong>. It separates content (HTML) from presentation (styles), making web pages beautiful and consistent.</p>

<h2>Three Ways to Add CSS</h2>
${codeBlock(
  "HTML",
  `<!-- 1. Inline CSS (least recommended) -->
<p style="color: red; font-size: 18px;">Red text</p>

<!-- 2. Internal CSS (inside <head>) -->
<style>
  p { color: blue; }
</style>

<!-- 3. External CSS (BEST practice) -->
<link rel="stylesheet" href="style.css">`,
)}

<h2>CSS Syntax</h2>
${codeBlock(
  "CSS",
  `/* selector { property: value; } */

h1 {
  color: navy;
  font-size: 32px;
  text-align: center;
}

p {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333333;
}

.highlight {
  background-color: yellow;
  padding: 5px 10px;
}`,
)}
${outputPreview(`<h1 style="color:navy;font-size:24px;text-align:center;margin:0 0 8px;">Styled Heading</h1>
<p style="font-family:Arial;line-height:1.6;color:#333;margin:0 0 8px;">A styled paragraph with nice line spacing and color.</p>
<span style="background:yellow;padding:4px 10px;border-radius:4px;">Highlighted text</span>`)}
</div>`;

PAGES["css-selectors"] = () =>
  tHead(
    "CSS Selectors",
    "CSS",
    "Selectors target HTML elements so you can apply styles to them.",
  ) +
  `
<h2>Types of Selectors</h2>
${codeBlock(
  "CSS",
  `/* Element selector */
p { color: gray; }

/* Class selector */
.btn { background: blue; color: white; }

/* ID selector */
#header { font-size: 24px; }

/* Descendant — p inside .container */
.container p { margin: 10px; }

/* Child — direct child only */
nav > ul { list-style: none; }

/* Multiple selectors */
h1, h2, h3 { font-family: Georgia; }

/* Pseudo-class */
a:hover { color: red; }
input:focus { border-color: blue; }
li:first-child { font-weight: bold; }
li:nth-child(2) { color: purple; }

/* Pseudo-element */
p::first-letter { font-size: 2em; }
p::before { content: "→ "; }

/* Attribute selector */
input[type="email"] { border: 2px solid green; }
a[target="_blank"]::after { content: " ↗"; }`,
)}

<h2>Selector Specificity</h2>
<p>When multiple rules target the same element, the most <em>specific</em> selector wins:</p>
<table class="prop-table">
  <thead><tr><th>Selector</th><th>Specificity Points</th></tr></thead>
  <tbody>
    <tr><td>Element (<code>p</code>)</td><td>1</td></tr>
    <tr><td>Class (<code>.box</code>)</td><td>10</td></tr>
    <tr><td>ID (<code>#main</code>)</td><td>100</td></tr>
    <tr><td>Inline style</td><td>1000</td></tr>
    <tr><td><code>!important</code></td><td>Overrides all</td></tr>
  </tbody>
</table>
</div>`;

PAGES["css-colors"] = () =>
  tHead(
    "Colors & Backgrounds",
    "CSS",
    "CSS supports multiple color formats and rich background options including gradients.",
  ) +
  `
<h2>Color Formats</h2>
${codeBlock(
  "CSS",
  `/* Named colors */
color: red;
color: tomato;
color: steelblue;

/* Hex (most common) */
color: #ff0000;      /* red */
color: #2563eb;      /* blue */
color: #fff;         /* white (shorthand) */

/* RGB */
color: rgb(255, 0, 0);
color: rgb(37, 99, 235);

/* RGBA (with transparency) */
color: rgba(0, 0, 0, 0.5);  /* 50% transparent black */

/* HSL */
color: hsl(220, 90%, 55%);

/* CSS Variables */
:root {
  --primary: #2563eb;
  --text: #1a1d2e;
}
h1 { color: var(--primary); }`,
)}

<h2>Backgrounds</h2>
${codeBlock(
  "CSS",
  `/* Solid color */
background-color: #f0f4f8;

/* Background image */
background-image: url('photo.jpg');
background-size: cover;
background-position: center;
background-repeat: no-repeat;

/* Linear gradient */
background: linear-gradient(135deg, #667eea, #764ba2);

/* Radial gradient */
background: radial-gradient(circle, #f093fb, #f5576c);

/* Multiple backgrounds */
background:
  url('logo.png') no-repeat right bottom,
  linear-gradient(to right, #eff6ff, #dbeafe);`,
)}
${outputPreview(`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;">
  <div style="background:#2563eb;height:50px;border-radius:6px;"></div>
  <div style="background:linear-gradient(135deg,#667eea,#764ba2);height:50px;border-radius:6px;"></div>
  <div style="background:linear-gradient(to right,#f093fb,#f5576c);height:50px;border-radius:6px;"></div>
  <div style="background:linear-gradient(135deg,#43e97b,#38f9d7);height:50px;border-radius:6px;"></div>
</div>`)}
</div>`;

PAGES["css-boxmodel"] = () =>
  tHead(
    "Box Model",
    "CSS",
    "Every HTML element is a box made of content, padding, border, and margin.",
  ) +
  `
<h2>The Box Model</h2>
<p>Understanding the box model is crucial for controlling layout in CSS. Every element consists of four layers:</p>
${outputPreview(`<div style="display:flex;justify-content:center;padding:10px;">
  <div style="background:#fef3c7;padding:16px;border:2px solid #f59e0b;position:relative;text-align:center;font-size:12px;">
    <div style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);color:#92400e;font-weight:600;">MARGIN</div>
    <div style="background:#dbeafe;padding:14px;border:2px dashed #3b82f6;">
      <div style="position:absolute;top:50%;transform:translateY(-50%);left:4px;color:#1e40af;font-size:11px;font-weight:600;">BORDER</div>
      <div style="background:#d1fae5;padding:12px;border:2px dashed #10b981;">
        <div style="background:white;padding:12px;font-weight:600;border:2px dashed #374151;">Content</div>
        <div style="color:#065f46;font-size:11px;font-weight:600;margin-top:4px;">PADDING</div>
      </div>
    </div>
  </div>
</div>`)}

${codeBlock(
  "CSS",
  `.box {
  /* Content area */
  width: 300px;
  height: 150px;

  /* Padding — inside the border */
  padding: 20px;
  /* or: padding-top padding-right padding-bottom padding-left */
  padding: 10px 20px 10px 20px;

  /* Border */
  border: 2px solid #2563eb;
  border-radius: 8px;

  /* Margin — outside the border */
  margin: 20px auto; /* center horizontally */
}

/* box-sizing: border-box (highly recommended!) */
* {
  box-sizing: border-box; /* includes padding & border in width */
}`,
)}

<div class="tip-box"><i class="bi bi-lightbulb-fill"></i> <span>Always add <code>* { box-sizing: border-box; }</code> at the top of your CSS. It makes sizing much more predictable!</span></div>
</div>`;

PAGES["css-flexbox"] = () =>
  tHead(
    "Flexbox",
    "CSS",
    "Flexbox is a powerful CSS layout system for aligning and distributing space among items in a container.",
  ) +
  `
<h2>Flexbox Basics</h2>
<p>Apply <code>display: flex</code> to a container, and its children become <em>flex items</em>.</p>
${codeBlock(
  "CSS",
  `.container {
  display: flex;

  /* Main axis direction */
  flex-direction: row;         /* row | column | row-reverse | column-reverse */

  /* Wrap items? */
  flex-wrap: wrap;             /* nowrap | wrap | wrap-reverse */

  /* Align on main axis (horizontal by default) */
  justify-content: center;    /* flex-start | flex-end | center | space-between | space-around | space-evenly */

  /* Align on cross axis (vertical by default) */
  align-items: center;        /* flex-start | flex-end | center | stretch | baseline */

  gap: 16px;                  /* spacing between items */
}

.item {
  flex: 1;         /* grow to fill available space */
  flex: 0 0 200px; /* fixed width, don't grow or shrink */
  order: 2;        /* change visual order */
  align-self: flex-end; /* override container's align-items */
}`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Flexbox Playground</h4>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
    <select id="jcSelect" onchange="updateFlex()" style="padding:6px 10px;border:1.5px solid #e3e8f0;border-radius:6px;font-size:13px;">
      <option value="flex-start">justify: flex-start</option>
      <option value="flex-end">justify: flex-end</option>
      <option value="center" selected>justify: center</option>
      <option value="space-between">justify: space-between</option>
      <option value="space-evenly">justify: space-evenly</option>
    </select>
    <select id="aiSelect" onchange="updateFlex()" style="padding:6px 10px;border:1.5px solid #e3e8f0;border-radius:6px;font-size:13px;">
      <option value="flex-start">align: flex-start</option>
      <option value="center" selected>align: center</option>
      <option value="flex-end">align: flex-end</option>
      <option value="stretch">align: stretch</option>
    </select>
  </div>
  <div id="flexDemo" style="display:flex;justify-content:center;align-items:center;gap:10px;background:#f8f9fc;border:1.5px dashed #e3e8f0;border-radius:8px;height:140px;transition:all .3s;">
    <div style="background:#2563eb;color:white;padding:10px 18px;border-radius:6px;font-weight:600;">A</div>
    <div style="background:#7c3aed;color:white;padding:10px 18px;border-radius:6px;font-weight:600;">B</div>
    <div style="background:#059669;color:white;padding:10px 18px;border-radius:6px;font-weight:600;">C</div>
  </div>
</div>
</div>`;

PAGES["css-grid"] = () =>
  tHead(
    "CSS Grid",
    "CSS",
    "CSS Grid is a two-dimensional layout system for creating complex row and column layouts.",
  ) +
  `
<h2>Grid Basics</h2>
${codeBlock(
  "CSS",
  `.grid-container {
  display: grid;

  /* Define columns */
  grid-template-columns: 1fr 1fr 1fr;     /* 3 equal columns */
  grid-template-columns: 200px auto 200px; /* fixed-auto-fixed */
  grid-template-columns: repeat(4, 1fr);  /* 4 equal columns */

  /* Define rows */
  grid-template-rows: auto 1fr auto;

  /* Gap */
  gap: 20px;
  column-gap: 20px;
  row-gap: 10px;
}

/* Item placement */
.item {
  grid-column: 1 / 3;    /* span from col 1 to col 3 */
  grid-row: 1 / 2;
  grid-column: span 2;   /* span 2 columns */
}

/* Named areas */
.layout {
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main   { grid-area: main; }
.footer { grid-area: footer; }`,
)}

${outputPreview(`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
  <div style="background:#dbeafe;padding:14px;border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:#1e40af;">1</div>
  <div style="background:#ede9fe;padding:14px;border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:#5b21b6;">2</div>
  <div style="background:#d1fae5;padding:14px;border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:#065f46;">3</div>
  <div style="background:#fee2e2;padding:14px;border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:#991b1b;grid-column:span 2;">4 (spans 2)</div>
  <div style="background:#fef3c7;padding:14px;border-radius:6px;text-align:center;font-size:13px;font-weight:600;color:#92400e;">5</div>
</div>`)}
</div>`;

PAGES["css-positioning"] = () =>
  tHead(
    "Positioning",
    "CSS",
    "CSS position controls exactly where an element appears on the page.",
  ) +
  `
<h2>Position Values</h2>
<table class="prop-table">
  <thead><tr><th>Value</th><th>Behaviour</th></tr></thead>
  <tbody>
    <tr><td><code>static</code></td><td>Default — follows normal document flow</td></tr>
    <tr><td><code>relative</code></td><td>Offset from its normal position; stays in flow</td></tr>
    <tr><td><code>absolute</code></td><td>Removed from flow; positioned relative to nearest positioned ancestor</td></tr>
    <tr><td><code>fixed</code></td><td>Stays fixed to viewport even when scrolling</td></tr>
    <tr><td><code>sticky</code></td><td>Sticks when scrolled past a threshold</td></tr>
  </tbody>
</table>
${codeBlock(
  "CSS",
  `/* Relative */
.box {
  position: relative;
  top: 10px;    /* move 10px down from original */
  left: 20px;
}

/* Absolute (inside a relative parent) */
.parent { position: relative; }
.child  {
  position: absolute;
  top: 0;
  right: 0;     /* pin to top-right corner */
}

/* Fixed navbar */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
}

/* Sticky sidebar */
.sidebar {
  position: sticky;
  top: 60px; /* sticks 60px from top */
}`,
)}
</div>`;

PAGES["css-animations"] = () =>
  tHead(
    "Animations",
    "CSS",
    "CSS animations and transitions bring your UI to life without JavaScript.",
  ) +
  `
<h2>Transitions</h2>
<p>Transitions smoothly animate a property change triggered by hover, focus, etc.</p>
${codeBlock(
  "CSS",
  `.btn {
  background: #2563eb;
  padding: 10px 24px;
  border-radius: 8px;
  /* Animate background over 0.3s */
  transition: background 0.3s ease;
}
.btn:hover { background: #1d4ed8; }

/* Multiple properties */
.card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.15);
}`,
)}

<h2>Keyframe Animations</h2>
${codeBlock(
  "CSS",
  `@keyframes bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-20px); }
  100% { transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.bouncing-ball {
  animation: bounce 1s ease infinite;
}

.page-intro {
  animation: fadeIn 0.5s ease forwards;
}

.loader {
  animation: spin 1s linear infinite;
}`,
)}

<h2>Live Demo</h2>
<div class="demo-area">
  <h4>🎬 Animation Showcase</h4>
  <div style="display:flex;gap:20px;align-items:center;flex-wrap:wrap;">
    <style>
      @keyframes dl-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
      @keyframes dl-spin{to{transform:rotate(360deg)}}
      @keyframes dl-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
    </style>
    <div style="width:40px;height:40px;background:#2563eb;border-radius:50%;animation:dl-bounce 1s ease infinite;"></div>
    <div style="width:40px;height:40px;border:4px solid #e5e7eb;border-top-color:#7c3aed;border-radius:50%;animation:dl-spin 0.8s linear infinite;"></div>
    <div style="width:40px;height:40px;background:#059669;border-radius:6px;animation:dl-pulse 1.2s ease infinite;"></div>
    <code style="font-size:13px;color:#6b7280;">bounce • spin • pulse</code>
  </div>
</div>
</div>`;

PAGES["css-responsive"] = () =>
  tHead(
    "Responsive Design",
    "CSS",
    "Responsive design makes your website look great on all screen sizes — from mobile to desktop.",
  ) +
  `
<h2>Media Queries</h2>
${codeBlock(
  "CSS",
  `/* Mobile-first approach (recommended) */

/* Base styles (mobile) */
.container { padding: 16px; }
.grid { grid-template-columns: 1fr; }

/* Tablet (≥ 768px) */
@media (min-width: 768px) {
  .container { padding: 32px; }
  .grid { grid-template-columns: 1fr 1fr; }
}

/* Desktop (≥ 1024px) */
@media (min-width: 1024px) {
  .container { max-width: 1200px; margin: 0 auto; }
  .grid { grid-template-columns: repeat(3, 1fr); }
}

/* Large screens */
@media (min-width: 1440px) {
  .grid { grid-template-columns: repeat(4, 1fr); }
}`,
)}

<h2>Viewport Meta Tag</h2>
${codeBlock(
  "HTML",
  `<!-- Required in every responsive page -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">`,
)}

<h2>Responsive Units</h2>
<table class="prop-table">
  <thead><tr><th>Unit</th><th>Meaning</th></tr></thead>
  <tbody>
    <tr><td><code>%</code></td><td>Relative to parent element</td></tr>
    <tr><td><code>vw</code></td><td>1% of viewport width</td></tr>
    <tr><td><code>vh</code></td><td>1% of viewport height</td></tr>
    <tr><td><code>rem</code></td><td>Relative to root font-size</td></tr>
    <tr><td><code>em</code></td><td>Relative to parent font-size</td></tr>
    <tr><td><code>clamp()</code></td><td>Fluid value between min and max</td></tr>
  </tbody>
</table>
${codeBlock(
  "CSS",
  `/* Fluid typography with clamp */
h1 {
  font-size: clamp(1.5rem, 4vw, 3rem);
  /* min: 24px, preferred: 4% viewport width, max: 48px */
}`,
)}
</div>`;

// ===========================
// BOOTSTRAP PAGES
// ===========================

PAGES["bs-intro"] = () =>
  tHead(
    "Bootstrap Introduction",
    "Bootstrap",
    "Bootstrap is the world's most popular CSS framework for building responsive, mobile-first websites quickly.",
  ) +
  `
<h2>What is Bootstrap?</h2>
<p>Bootstrap provides ready-made CSS classes and JavaScript components so you can build beautiful, responsive websites without writing CSS from scratch.</p>

<h2>Installation</h2>
${codeBlock(
  "HTML",
  `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bootstrap Page</title>
  <!-- Bootstrap CSS (CDN) -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css">
</head>
<body>

  <div class="container">
    <h1 class="text-primary">Hello Bootstrap!</h1>
    <p class="lead">Bootstrap makes styling easy.</p>
    <button class="btn btn-primary">Click Me</button>
  </div>

  <!-- Bootstrap JS (for interactive components) -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
)}

<h2>Key Concepts</h2>
<ul>
  <li><strong>Container</strong> — Wraps content and provides max-width at breakpoints</li>
  <li><strong>Grid system</strong> — 12-column responsive layout</li>
  <li><strong>Components</strong> — Ready-made UI elements (navbar, cards, modals…)</li>
  <li><strong>Utilities</strong> — Single-purpose helper classes (margin, padding, colors)</li>
</ul>

<h2>Bootstrap Breakpoints</h2>
<table class="prop-table">
  <thead><tr><th>Breakpoint</th><th>Prefix</th><th>Width</th></tr></thead>
  <tbody>
    <tr><td>Extra small</td><td>(none)</td><td>&lt; 576px</td></tr>
    <tr><td>Small</td><td><code>sm</code></td><td>≥ 576px</td></tr>
    <tr><td>Medium</td><td><code>md</code></td><td>≥ 768px</td></tr>
    <tr><td>Large</td><td><code>lg</code></td><td>≥ 992px</td></tr>
    <tr><td>Extra large</td><td><code>xl</code></td><td>≥ 1200px</td></tr>
    <tr><td>XXL</td><td><code>xxl</code></td><td>≥ 1400px</td></tr>
  </tbody>
</table>
</div>`;

PAGES["bs-grid"] = () =>
  tHead(
    "Bootstrap Grid System",
    "Bootstrap",
    "Bootstrap's 12-column grid lets you create complex responsive layouts with simple class names.",
  ) +
  `
<h2>Grid Structure</h2>
${codeBlock(
  "HTML",
  `<div class="container">
  <div class="row">

    <!-- 3 equal columns on all screens -->
    <div class="col">Column 1</div>
    <div class="col">Column 2</div>
    <div class="col">Column 3</div>

  </div>
</div>

<!-- Responsive: 1 col mobile → 2 col tablet → 4 col desktop -->
<div class="row">
  <div class="col-12 col-md-6 col-lg-3">Box 1</div>
  <div class="col-12 col-md-6 col-lg-3">Box 2</div>
  <div class="col-12 col-md-6 col-lg-3">Box 3</div>
  <div class="col-12 col-md-6 col-lg-3">Box 4</div>
</div>

<!-- Specific column widths (total must = 12) -->
<div class="row">
  <div class="col-8">Main content (8/12)</div>
  <div class="col-4">Sidebar (4/12)</div>
</div>

<!-- Offset columns -->
<div class="row">
  <div class="col-4 offset-4">Centered column</div>
</div>`,
)}

${outputPreview(`<div style="font-size:13px;">
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:8px;">
    <div style="background:#dbeafe;padding:10px;border-radius:5px;text-align:center;">col</div>
    <div style="background:#dbeafe;padding:10px;border-radius:5px;text-align:center;">col</div>
    <div style="background:#dbeafe;padding:10px;border-radius:5px;text-align:center;">col</div>
  </div>
  <div style="display:grid;grid-template-columns:2fr 1fr;gap:8px;">
    <div style="background:#ede9fe;padding:10px;border-radius:5px;text-align:center;">col-8 (Main)</div>
    <div style="background:#d1fae5;padding:10px;border-radius:5px;text-align:center;">col-4 (Sidebar)</div>
  </div>
</div>`)}
</div>`;

PAGES["bs-navbar"] = () =>
  tHead(
    "Bootstrap Navbar",
    "Bootstrap",
    "Bootstrap's navbar component creates responsive navigation headers with built-in collapse behaviour.",
  ) +
  `
<h2>Basic Navbar</h2>
${codeBlock(
  "HTML",
  `<nav class="navbar navbar-expand-lg bg-dark navbar-dark">
  <div class="container">

    <!-- Brand/Logo -->
    <a class="navbar-brand" href="#">MyWebsite</a>

    <!-- Hamburger toggle (for mobile) -->
    <button class="navbar-toggler" type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navMenu">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Collapsible menu -->
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item">
          <a class="nav-link active" href="#">Home</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Contact</a>
        </li>
        <li class="nav-item">
          <a class="btn btn-primary ms-2" href="#">Sign Up</a>
        </li>
      </ul>
    </div>

  </div>
</nav>`,
)}

${outputPreview(`<nav style="background:#1e293b;padding:12px 20px;border-radius:8px;display:flex;align-items:center;gap:20px;">
  <span style="color:white;font-weight:700;font-size:16px;">MyWebsite</span>
  <div style="display:flex;gap:16px;margin-left:auto;align-items:center;">
    <a href="#" style="color:rgba(255,255,255,.85);text-decoration:none;font-size:14px;">Home</a>
    <a href="#" style="color:rgba(255,255,255,.6);text-decoration:none;font-size:14px;">About</a>
    <a href="#" style="color:rgba(255,255,255,.6);text-decoration:none;font-size:14px;">Contact</a>
    <a href="#" style="background:#2563eb;color:white;padding:5px 14px;border-radius:5px;text-decoration:none;font-size:13px;">Sign Up</a>
  </div>
</nav>`)}

<h2>Navbar Color Themes</h2>
${codeBlock(
  "HTML",
  `<nav class="navbar bg-primary navbar-dark">...</nav>
<nav class="navbar bg-light navbar-light">...</nav>
<nav class="navbar bg-dark navbar-dark">...</nav>
<nav class="navbar" style="background: linear-gradient(to right, #6366f1, #8b5cf6);">...</nav>`,
)}
</div>`;

PAGES["bs-buttons"] = () =>
  tHead(
    "Bootstrap Buttons",
    "Bootstrap",
    "Bootstrap provides a rich set of button styles, sizes, and states out of the box.",
  ) +
  `
<h2>Button Variants</h2>
${codeBlock(
  "HTML",
  `<!-- Filled buttons -->
<button class="btn btn-primary">Primary</button>
<button class="btn btn-secondary">Secondary</button>
<button class="btn btn-success">Success</button>
<button class="btn btn-danger">Danger</button>
<button class="btn btn-warning">Warning</button>
<button class="btn btn-info">Info</button>
<button class="btn btn-light">Light</button>
<button class="btn btn-dark">Dark</button>

<!-- Outline buttons -->
<button class="btn btn-outline-primary">Outline</button>

<!-- Sizes -->
<button class="btn btn-primary btn-lg">Large</button>
<button class="btn btn-primary">Default</button>
<button class="btn btn-primary btn-sm">Small</button>

<!-- Full width -->
<button class="btn btn-primary w-100">Block Button</button>

<!-- Disabled -->
<button class="btn btn-primary" disabled>Disabled</button>

<!-- Button as link -->
<a href="#" class="btn btn-success">Link Button</a>`,
)}

${outputPreview(`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
  <button style="background:#0d6efd;color:white;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;">Primary</button>
  <button style="background:#198754;color:white;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;">Success</button>
  <button style="background:#dc3545;color:white;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;">Danger</button>
  <button style="background:#ffc107;color:#212529;border:none;padding:6px 14px;border-radius:5px;cursor:pointer;">Warning</button>
  <button style="background:transparent;color:#0d6efd;border:1.5px solid #0d6efd;padding:6px 14px;border-radius:5px;cursor:pointer;">Outline</button>
</div>
<button style="background:#0d6efd;color:white;border:none;padding:10px 20px;border-radius:5px;font-size:15px;cursor:pointer;">Large Button</button>`)}
</div>`;

PAGES["bs-cards"] = () =>
  tHead(
    "Bootstrap Cards",
    "Bootstrap",
    "Cards are flexible content containers with headers, footers, images, and rich content.",
  ) +
  `
<h2>Basic Card</h2>
${codeBlock(
  "HTML",
  `<div class="card" style="width: 300px;">
  <img src="photo.jpg" class="card-img-top" alt="Card image">
  <div class="card-body">
    <h5 class="card-title">Card Title</h5>
    <p class="card-text">Some quick example text to build on the card.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>

<!-- Card with header and footer -->
<div class="card">
  <div class="card-header">Featured</div>
  <div class="card-body">
    <h5 class="card-title">Special title</h5>
    <p class="card-text">Content here.</p>
  </div>
  <div class="card-footer text-muted">2 days ago</div>
</div>

<!-- Card grid -->
<div class="row row-cols-1 row-cols-md-3 g-4">
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
  <div class="col"><div class="card h-100">...</div></div>
</div>`,
)}

${outputPreview(`<div style="display:flex;gap:16px;flex-wrap:wrap;">
  <div style="border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;width:200px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
    <div style="background:linear-gradient(135deg,#2563eb,#7c3aed);height:80px;"></div>
    <div style="padding:14px;">
      <div style="font-weight:600;margin-bottom:6px;font-size:14px;">Card Title</div>
      <div style="font-size:12px;color:#6b7280;margin-bottom:10px;">Quick description text here.</div>
      <button style="background:#0d6efd;color:white;border:none;padding:5px 12px;border-radius:5px;font-size:12px;cursor:pointer;">Read More</button>
    </div>
  </div>
  <div style="border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;width:200px;box-shadow:0 2px 8px rgba(0,0,0,.06);">
    <div style="background:#f8fafc;border-bottom:1px solid #e2e8f0;padding:8px 14px;font-size:12px;font-weight:600;color:#6b7280;">FEATURED</div>
    <div style="padding:14px;">
      <div style="font-weight:600;margin-bottom:6px;font-size:14px;">Another Card</div>
      <div style="font-size:12px;color:#6b7280;">With header section.</div>
    </div>
    <div style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:8px 14px;font-size:11px;color:#9ca3af;">3 days ago</div>
  </div>
</div>`)}
</div>`;

PAGES["bs-forms"] = () =>
  tHead(
    "Bootstrap Forms",
    "Bootstrap",
    "Bootstrap forms are styled automatically with proper spacing, labels, and validation states.",
  ) +
  `
<h2>Basic Bootstrap Form</h2>
${codeBlock(
  "HTML",
  `<form>
  <!-- Text input -->
  <div class="mb-3">
    <label for="name" class="form-label">Full Name</label>
    <input type="text" class="form-control" id="name" placeholder="John Doe">
  </div>

  <!-- Email -->
  <div class="mb-3">
    <label for="email" class="form-label">Email address</label>
    <input type="email" class="form-control" id="email" placeholder="you@example.com">
    <div class="form-text">We'll never share your email.</div>
  </div>

  <!-- Select -->
  <div class="mb-3">
    <label for="course" class="form-label">Select Course</label>
    <select class="form-select" id="course">
      <option>HTML</option>
      <option>CSS</option>
      <option>JavaScript</option>
    </select>
  </div>

  <!-- Textarea -->
  <div class="mb-3">
    <label for="message" class="form-label">Message</label>
    <textarea class="form-control" id="message" rows="3"></textarea>
  </div>

  <!-- Checkbox -->
  <div class="mb-3 form-check">
    <input type="checkbox" class="form-check-input" id="agree">
    <label class="form-check-label" for="agree">I agree to terms</label>
  </div>

  <button type="submit" class="btn btn-primary">Submit</button>
</form>`,
)}
</div>`;

PAGES["bs-modals"] = () =>
  tHead(
    "Bootstrap Modals",
    "Bootstrap",
    "Modals are popup dialog boxes that overlay the current page for confirmations, alerts, or forms.",
  ) +
  `
<h2>Basic Modal</h2>
${codeBlock(
  "HTML",
  `<!-- Trigger Button -->
<button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#myModal">
  Open Modal
</button>

<!-- Modal Structure -->
<div class="modal fade" id="myModal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">

      <!-- Header -->
      <div class="modal-header">
        <h5 class="modal-title">Modal Title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>

      <!-- Body -->
      <div class="modal-body">
        <p>Modal body content goes here.</p>
      </div>

      <!-- Footer -->
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
        <button class="btn btn-primary">Save Changes</button>
      </div>

    </div>
  </div>
</div>`,
)}

<h2>Modal Sizes</h2>
${codeBlock(
  "HTML",
  `<!-- Small -->
<div class="modal-dialog modal-sm">...</div>

<!-- Large -->
<div class="modal-dialog modal-lg">...</div>

<!-- Extra Large -->
<div class="modal-dialog modal-xl">...</div>

<!-- Full screen -->
<div class="modal-dialog modal-fullscreen">...</div>

<!-- Centered vertically -->
<div class="modal-dialog modal-dialog-centered">...</div>`,
)}
</div>`;

PAGES["bs-utilities"] = () =>
  tHead(
    "Bootstrap Utilities",
    "Bootstrap",
    "Utility classes let you apply common CSS directly from your HTML without writing custom CSS.",
  ) +
  `
<h2>Spacing Utilities</h2>
${codeBlock(
  "HTML",
  `<!-- Margin: m-{size} or m{direction}-{size} -->
<!-- size: 0,1,2,3,4,5 (0=0, 5=3rem) -->
<div class="mt-3">margin-top: 1rem</div>
<div class="mb-4">margin-bottom: 1.5rem</div>
<div class="mx-auto">margin left & right auto (center)</div>
<div class="ms-2 me-2">margin start & end</div>
<div class="p-3">padding: 1rem all sides</div>
<div class="px-4 py-2">padding x-axis & y-axis</div>`,
)}

<h2>Text Utilities</h2>
${codeBlock(
  "HTML",
  `<p class="text-start">Left aligned</p>
<p class="text-center">Center aligned</p>
<p class="text-end">Right aligned</p>
<p class="text-primary">Primary color</p>
<p class="text-danger">Danger color</p>
<p class="text-muted">Muted/gray</p>
<p class="fw-bold">Bold text</p>
<p class="fst-italic">Italic text</p>
<p class="fs-4">Font size 4</p>
<p class="text-uppercase">Uppercase</p>`,
)}

<h2>Display & Flex Utilities</h2>
${codeBlock(
  "HTML",
  `<div class="d-flex justify-content-between align-items-center">
  <span>Left</span>
  <span>Center</span>
  <span>Right</span>
</div>

<div class="d-none d-md-block">Hidden on mobile, shown on tablet+</div>
<div class="d-block d-md-none">Shown on mobile only</div>

<div class="d-grid gap-2">
  <button class="btn btn-primary">Full width btn 1</button>
  <button class="btn btn-outline-primary">Full width btn 2</button>
</div>`,
)}
</div>`;

// ===========================
// JAVASCRIPT PAGES
// ===========================

PAGES["js-intro"] = () =>
  tHead(
    "JavaScript Introduction",
    "JavaScript",
    "JavaScript is the programming language of the web, adding interactivity and dynamic behavior to pages.",
  ) +
  `
<h2>What is JavaScript?</h2>
<p>JavaScript (JS) is a lightweight, interpreted programming language. It runs in the browser and makes web pages interactive — responding to clicks, fetching data, animating elements, and much more.</p>

<h2>Adding JavaScript to HTML</h2>
${codeBlock(
  "HTML",
  `<!-- Inline (not recommended) -->
<button onclick="alert('Hello!')">Click</button>

<!-- Internal (inside <script> tag) -->
<script>
  console.log("Hello from JS!");
  document.getElementById("demo").textContent = "Changed!";
</script>

<!-- External file (BEST PRACTICE) -->
<script src="script.js" defer></script>`,
)}

<h2>Your First Script</h2>
${codeBlock(
  "JavaScript",
  `// This is a single-line comment

/*
  This is a
  multi-line comment
*/

// Display a message
console.log("Hello, World!");

// Alert popup
alert("Welcome to DevLearn!");

// Write to the page
document.write("<h2>Dynamic Content!</h2>");

// Modify an element
document.getElementById("title").textContent = "New Title";`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Try JavaScript</h4>
  <button class="demo-btn" onclick="document.getElementById('jsDemoOut').textContent = 'Hello from JavaScript! 🎉 Clicked at ' + new Date().toLocaleTimeString()">Click Me!</button>
  <button class="demo-btn" style="background:#7c3aed;" onclick="document.getElementById('jsDemoOut').style.color = '#' + Math.floor(Math.random()*16777215).toString(16)">Random Color</button>
  <div class="demo-output-box" id="jsDemoOut">Output will appear here...</div>
</div>
</div>`;

PAGES["js-variables"] = () =>
  tHead(
    "Variables",
    "JavaScript",
    "Variables store data values. JavaScript has three ways to declare variables: var, let, and const.",
  ) +
  `
<h2>Declaring Variables</h2>
${codeBlock(
  "JavaScript",
  `// let — block-scoped, can be reassigned
let name = "Alice";
let age = 25;
name = "Bob"; // OK

// const — block-scoped, CANNOT be reassigned
const PI = 3.14159;
const MAX_SIZE = 100;
// PI = 3; // ❌ Error!

// var — function-scoped (avoid in modern JS)
var oldWay = "legacy";

// Multiple declarations
let x = 1, y = 2, z = 3;

// No value yet (undefined)
let score;
console.log(score); // undefined`,
)}

<h2>Naming Rules</h2>
<ul>
  <li>Must start with a letter, <code>$</code>, or <code>_</code></li>
  <li>Can contain letters, digits, <code>$</code>, <code>_</code></li>
  <li>Case-sensitive: <code>name</code> ≠ <code>Name</code></li>
  <li>Cannot be a reserved keyword (<code>let</code>, <code>if</code>, <code>return</code>…)</li>
  <li>Use <strong>camelCase</strong> by convention: <code>myVariableName</code></li>
</ul>

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Variable Calculator</h4>
  <input class="demo-input" id="varA" type="number" placeholder="First number" value="10">
  <input class="demo-input" id="varB" type="number" placeholder="Second number" value="5">
  <button class="demo-btn" onclick="
    const a = Number(document.getElementById('varA').value);
    const b = Number(document.getElementById('varB').value);
    document.getElementById('varOut').innerHTML =
      'Sum: ' + (a+b) + ' | Diff: ' + (a-b) + ' | Product: ' + (a*b) + ' | Quotient: ' + (b !== 0 ? (a/b).toFixed(2) : 'undefined');
  ">Calculate</button>
  <div class="demo-output-box" id="varOut">Results appear here</div>
</div>
</div>`;

PAGES["js-datatypes"] = () =>
  tHead(
    "Data Types",
    "JavaScript",
    "JavaScript has 8 data types: string, number, bigint, boolean, undefined, null, symbol, and object.",
  ) +
  `
<h2>Primitive Types</h2>
${codeBlock(
  "JavaScript",
  `// String
let name = "Alice";
let greeting = 'Hello';
let template = \`Hi, \${name}!\`; // template literal

// Number (integers and floats)
let age = 25;
let price = 9.99;
let hex = 0xff;
let inf = Infinity;
let nan = NaN; // Not a Number

// Boolean
let isLoggedIn = true;
let isEmpty = false;

// Undefined — declared but no value
let x;
console.log(x); // undefined

// Null — intentionally empty
let data = null;

// Symbol — unique identifier
let id = Symbol("id");

// BigInt — very large numbers
let big = 9007199254740991n;`,
)}

<h2>Objects & Arrays</h2>
${codeBlock(
  "JavaScript",
  `// Object
const person = {
  name: "Alice",
  age: 25,
  isStudent: true
};
console.log(person.name);  // Alice
console.log(person["age"]); // 25

// Array
const fruits = ["apple", "banana", "mango"];
console.log(fruits[0]); // apple
console.log(fruits.length); // 3

// typeof operator
console.log(typeof "hello");  // "string"
console.log(typeof 42);       // "number"
console.log(typeof true);     // "boolean"
console.log(typeof null);     // "object" (quirk!)
console.log(typeof undefined);// "undefined"`,
)}

<div class="warn-box"><i class="bi bi-exclamation-triangle-fill"></i> <span><code>typeof null</code> returns <code>"object"</code> — this is a historical JavaScript bug that persists for compatibility.</span></div>
</div>`;

PAGES["js-operators"] = () =>
  tHead(
    "Operators",
    "JavaScript",
    "Operators perform operations on values. JavaScript supports arithmetic, comparison, logical, and more.",
  ) +
  `
<h2>Arithmetic Operators</h2>
${codeBlock(
  "JavaScript",
  `let a = 10, b = 3;

console.log(a + b);  // 13  (addition)
console.log(a - b);  // 7   (subtraction)
console.log(a * b);  // 30  (multiplication)
console.log(a / b);  // 3.33 (division)
console.log(a % b);  // 1   (modulus/remainder)
console.log(a ** b); // 1000 (exponentiation)

// Increment / Decrement
let x = 5;
x++;  // x = 6
x--;  // x = 5
++x;  // x = 6 (pre-increment)`,
)}

<h2>Comparison & Logical Operators</h2>
${codeBlock(
  "JavaScript",
  `// Comparison
5 == "5"   // true  (loose equality)
5 === "5"  // false (strict equality — checks type too!)
5 !== "5"  // true
10 > 5     // true
10 <= 10   // true

// Logical
true && false  // false (AND)
true || false  // true  (OR)
!true          // false (NOT)

// Ternary (shorthand if/else)
let age = 20;
let status = age >= 18 ? "adult" : "minor";
// status = "adult"

// Nullish coalescing
let user = null;
let name = user ?? "Guest"; // "Guest"`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Operator Tester</h4>
  <input class="demo-input" id="opA" placeholder="Value A (e.g. 10)" style="max-width:160px;display:inline-block;">
  <input class="demo-input" id="opB" placeholder="Value B (e.g. 5)" style="max-width:160px;display:inline-block;margin-left:8px;">
  <button class="demo-btn" onclick="
    const a = Number(document.getElementById('opA').value) || 0;
    const b = Number(document.getElementById('opB').value) || 0;
    document.getElementById('opOut').innerHTML = \`
      \${a} + \${b} = \${a+b}<br>
      \${a} > \${b}: \${a > b}<br>
      \${a} === \${b}: \${a === b}<br>
      \${a} && \${b}: \${a && b}<br>
      Ternary: \${a > b ? a + ' is bigger' : b + ' is bigger or equal'}
    \`;
  ">Test Operators</button>
  <div class="demo-output-box" id="opOut" style="display:block;min-height:80px;font-family:monospace;font-size:13px;"></div>
</div>
</div>`;

PAGES["js-functions"] = () =>
  tHead(
    "Functions",
    "JavaScript",
    "Functions are reusable blocks of code that perform a specific task.",
  ) +
  `
<h2>Function Declaration</h2>
${codeBlock(
  "JavaScript",
  `// Function declaration
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Alice")); // Hello, Alice!

// Function expression
const add = function(a, b) {
  return a + b;
};

// Arrow function (ES6)
const multiply = (a, b) => a * b;
const square = n => n * n;  // one param, no parens needed

// Default parameters
function welcome(name = "Guest") {
  return \`Welcome, \${name}!\`;
}
welcome();        // Welcome, Guest!
welcome("Alice"); // Welcome, Alice!

// Rest parameters
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
sum(1, 2, 3, 4); // 10`,
)}

<h2>Scope</h2>
${codeBlock(
  "JavaScript",
  `let globalVar = "I'm global";

function myFunction() {
  let localVar = "I'm local";
  console.log(globalVar); // ✅ accessible
  console.log(localVar);  // ✅ accessible
}

console.log(globalVar); // ✅
console.log(localVar);  // ❌ ReferenceError`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Function Lab</h4>
  <input class="demo-input" id="fnInput" placeholder="Enter your name">
  <button class="demo-btn" onclick="
    const name = document.getElementById('fnInput').value || 'World';
    const greet = (n) => \`Hello, \${n}! 👋\`;
    const shout = (n) => greet(n).toUpperCase();
    const reverse = (n) => n.split('').reverse().join('');
    document.getElementById('fnOut').innerHTML =
      greet(name) + '<br>' + shout(name) + '<br>Reversed: ' + reverse(name);
  ">Run Functions</button>
  <div class="demo-output-box" id="fnOut" style="display:block;font-family:monospace;font-size:13px;"></div>
</div>
</div>`;

PAGES["js-arrays"] = () =>
  tHead(
    "Arrays & Objects",
    "JavaScript",
    "Arrays store ordered lists of values; objects store key-value pairs. Both are essential in JavaScript.",
  ) +
  `
<h2>Arrays</h2>
${codeBlock(
  "JavaScript",
  `// Create
const fruits = ["apple", "banana", "mango"];

// Access
console.log(fruits[0]);       // apple
console.log(fruits.length);   // 3

// Modify
fruits.push("orange");        // add to end
fruits.pop();                 // remove from end
fruits.unshift("grape");      // add to start
fruits.shift();               // remove from start

// Iterate
fruits.forEach(f => console.log(f));

// Transform
const upper = fruits.map(f => f.toUpperCase());
const aFruits = fruits.filter(f => f.startsWith("a"));
const total = [1,2,3,4].reduce((sum, n) => sum + n, 0);

// Spread operator
const more = [...fruits, "kiwi", "lemon"];

// Destructuring
const [first, second, ...rest] = fruits;`,
)}

<h2>Objects</h2>
${codeBlock(
  "JavaScript",
  `// Create
const person = { name: "Alice", age: 25, city: "Hyderabad" };

// Access
console.log(person.name);      // Alice
console.log(person["city"]);   // Hyderabad

// Add / Update
person.email = "alice@mail.com";
person.age = 26;

// Delete
delete person.city;

// Loop over keys
for (let key in person) {
  console.log(key + ": " + person[key]);
}

// Object methods
Object.keys(person);    // ["name", "age", "email"]
Object.values(person);  // ["Alice", 26, "alice@mail.com"]

// Destructuring
const { name, age } = person;
console.log(name, age); // Alice 26`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Array Explorer</h4>
  <input class="demo-input" id="arrInput" placeholder="Enter items separated by commas (e.g. apple,banana,mango)">
  <button class="demo-btn" onclick="
    const items = document.getElementById('arrInput').value.split(',').map(s => s.trim()).filter(Boolean);
    if (!items.length) return;
    document.getElementById('arrOut').innerHTML =
      'Array: [' + items.join(', ') + ']<br>' +
      'Length: ' + items.length + '<br>' +
      'Sorted: [' + [...items].sort().join(', ') + ']<br>' +
      'Reversed: [' + [...items].reverse().join(', ') + ']<br>' +
      'Uppercase: [' + items.map(i => i.toUpperCase()).join(', ') + ']';
  ">Explore</button>
  <div class="demo-output-box" id="arrOut" style="display:block;font-family:monospace;font-size:13px;"></div>
</div>
</div>`;

PAGES["js-dom"] = () =>
  tHead(
    "DOM Manipulation",
    "JavaScript",
    "The DOM (Document Object Model) lets JavaScript access and modify the HTML and CSS of a page.",
  ) +
  `
<h2>Selecting Elements</h2>
${codeBlock(
  "JavaScript",
  `// By ID
const title = document.getElementById("title");

// By class
const items = document.getElementsByClassName("item");

// CSS selector (returns first match)
const btn = document.querySelector(".btn");
const input = document.querySelector("input[type='text']");

// CSS selector (returns all matches)
const all = document.querySelectorAll("p");

// Modern: chain selectors
document.querySelector("#nav > ul > li:first-child");`,
)}

<h2>Modifying the DOM</h2>
${codeBlock(
  "JavaScript",
  `const el = document.getElementById("myDiv");

// Text content
el.textContent = "New text";

// HTML content
el.innerHTML = "<strong>Bold</strong> text";

// CSS styles
el.style.color = "red";
el.style.backgroundColor = "#eff6ff";
el.style.display = "none"; // hide

// CSS classes
el.classList.add("active");
el.classList.remove("active");
el.classList.toggle("dark");

// Attributes
el.setAttribute("data-id", "123");
el.getAttribute("data-id"); // "123"
el.removeAttribute("data-id");

// Create and append elements
const newP = document.createElement("p");
newP.textContent = "I was created by JS!";
document.body.appendChild(newP);
el.insertAdjacentHTML("beforeend", "<span>Added!</span>");`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 DOM Lab</h4>
  <div id="domTarget" style="padding:14px;border-radius:8px;border:1.5px solid #e3e8f0;margin-bottom:10px;transition:all .3s;text-align:center;font-size:16px;">I am the target element!</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;">
    <button class="demo-btn" onclick="document.getElementById('domTarget').textContent='Text changed! ✅'">Change Text</button>
    <button class="demo-btn" style="background:#059669;" onclick="document.getElementById('domTarget').style.background='#d1fae5';document.getElementById('domTarget').style.color='#065f46'">Green Style</button>
    <button class="demo-btn" style="background:#dc2626;" onclick="document.getElementById('domTarget').style.background='#fee2e2';document.getElementById('domTarget').style.color='#991b1b'">Red Style</button>
    <button class="demo-btn" style="background:#374151;" onclick="document.getElementById('domTarget').innerHTML='<strong>Bold HTML</strong> injected! 🎯'">Set HTML</button>
    <button class="demo-btn" style="background:#6b7280;" onclick="const t=document.getElementById('domTarget');t.style.cssText='';t.textContent='I am the target element!'">Reset</button>
  </div>
</div>
</div>`;

PAGES["js-events"] = () =>
  tHead(
    "Events",
    "JavaScript",
    "Events are actions triggered by the user or browser. JavaScript can listen and respond to them.",
  ) +
  `
<h2>Common Events</h2>
<table class="prop-table">
  <thead><tr><th>Event</th><th>Trigger</th></tr></thead>
  <tbody>
    <tr><td><code>click</code></td><td>User clicks element</td></tr>
    <tr><td><code>dblclick</code></td><td>Double click</td></tr>
    <tr><td><code>mouseover</code></td><td>Mouse enters element</td></tr>
    <tr><td><code>mouseout</code></td><td>Mouse leaves element</td></tr>
    <tr><td><code>keydown</code></td><td>Key pressed</td></tr>
    <tr><td><code>keyup</code></td><td>Key released</td></tr>
    <tr><td><code>input</code></td><td>Input value changes</td></tr>
    <tr><td><code>submit</code></td><td>Form submitted</td></tr>
    <tr><td><code>load</code></td><td>Page/resource loaded</td></tr>
    <tr><td><code>scroll</code></td><td>Page is scrolled</td></tr>
  </tbody>
</table>

<h2>addEventListener</h2>
${codeBlock(
  "JavaScript",
  `// Preferred method
const btn = document.querySelector("#myBtn");

btn.addEventListener("click", function(event) {
  console.log("Clicked!", event);
  console.log("Target:", event.target);
});

// Arrow function
btn.addEventListener("click", (e) => {
  e.preventDefault(); // prevent default action
  e.stopPropagation(); // stop bubbling
});

// Keyboard events
document.addEventListener("keydown", (e) => {
  console.log("Key pressed:", e.key, e.keyCode);
  if (e.key === "Enter") handleSubmit();
  if (e.ctrlKey && e.key === "s") saveDocument();
});

// Input event
const input = document.querySelector("input");
input.addEventListener("input", (e) => {
  console.log("Current value:", e.target.value);
});`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Event Logger</h4>
  <input class="demo-input" id="evtInput" placeholder="Type here, click, press keys…" 
    oninput="addEvt('input', this.value)"
    onkeydown="addEvt('keydown', event.key)"
    onmouseenter="addEvt('mouseenter', 'entered')"
    onclick="addEvt('click', 'input clicked')">
  <button class="demo-btn" onclick="addEvt('button click', 'button was clicked')" onmouseover="addEvt('mouseover', 'hovering button')">Fire Events</button>
  <button class="demo-btn" style="background:#dc2626;" onclick="document.getElementById('evtLog').innerHTML=''">Clear</button>
  <div id="evtLog" class="demo-output-box" style="display:block;flex-direction:column;align-items:flex-start;max-height:150px;overflow-y:auto;font-size:12px;font-family:monospace;"></div>
</div>
</div>`;

PAGES["js-es6"] = () =>
  tHead(
    "ES6 Features",
    "JavaScript",
    "ES6 (ES2015) introduced major improvements to JavaScript — arrow functions, destructuring, modules, and more.",
  ) +
  `
<h2>Key ES6+ Features</h2>
${codeBlock(
  "JavaScript",
  `// 1. let & const (covered in Variables topic)

// 2. Arrow Functions
const greet = name => \`Hello, \${name}!\`;

// 3. Template Literals
const msg = \`Name: \${name}, Age: \${age}\`;
const html = \`<div class="card">\${content}</div>\`;

// 4. Destructuring
const { name, age } = person;
const [first, , third] = array;

// 5. Spread Operator
const newArr = [...arr1, ...arr2];
const newObj = { ...obj1, extra: "value" };

// 6. Rest Parameters
const sum = (...nums) => nums.reduce((a,b) => a+b, 0);

// 7. Default Parameters
const hello = (name = "World") => \`Hello \${name}\`;

// 8. Classes
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return \`\${this.name} makes a sound.\`;
  }
}
class Dog extends Animal {
  speak() {
    return \`\${this.name} barks!  🐕\`;
  }
}

// 9. Modules (import/export)
export const PI = 3.14;
export function add(a, b) { return a + b; }
import { PI, add } from './math.js';

// 10. Optional Chaining & Nullish Coalescing
const city = user?.address?.city ?? "Unknown";`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 ES6 Demo</h4>
  <button class="demo-btn" onclick="
    class Animal {
      constructor(n){ this.name=n; }
      speak(){ return this.name + ' makes a sound'; }
    }
    class Dog extends Animal {
      speak(){ return this.name + ' says: Woof! 🐕'; }
    }
    const d = new Dog('Rex');
    const nums = [1,2,3,4,5];
    const doubled = nums.map(n => n * 2);
    const sum = (...n) => n.reduce((a,b)=>a+b,0);
    document.getElementById('es6Out').innerHTML = [
      d.speak(),
      'Original: [' + nums + ']',
      'Doubled: [' + doubled + ']',
      'Sum(1..5): ' + sum(...nums),
    ].join('<br>');
  ">Run ES6 Demo</button>
  <div class="demo-output-box" id="es6Out" style="display:block;font-family:monospace;font-size:13px;"></div>
</div>
</div>`;

PAGES["js-async"] = () =>
  tHead(
    "Async / Await",
    "JavaScript",
    "Async/Await is modern JavaScript syntax for handling asynchronous operations like API calls and timers.",
  ) +
  `
<h2>Callbacks → Promises → Async/Await</h2>
${codeBlock(
  "JavaScript",
  `// Old way: Callbacks (messy)
fetchData(function(data) {
  process(data, function(result) {
    save(result, function() {
      console.log("Done!"); // "Callback hell"
    });
  });
});

// Better: Promises
fetchData()
  .then(data => process(data))
  .then(result => save(result))
  .then(() => console.log("Done!"))
  .catch(err => console.error(err));

// Best: Async/Await
async function handleData() {
  try {
    const data = await fetchData();
    const result = await process(data);
    await save(result);
    console.log("Done!");
  } catch (err) {
    console.error("Error:", err);
  }
}`,
)}

<h2>Fetch API (Real-world async)</h2>
${codeBlock(
  "JavaScript",
  `// Fetch data from an API
async function getUser(id) {
  const response = await fetch(\`https://api.example.com/users/\${id}\`);

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  const data = await response.json();
  return data;
}

// Call it
getUser(1).then(user => {
  console.log(user.name);
  document.getElementById("username").textContent = user.name;
});

// Promise.all — run multiple async operations simultaneously
const [users, posts] = await Promise.all([
  fetch('/api/users').then(r => r.json()),
  fetch('/api/posts').then(r => r.json())
]);`,
)}

<h2>Interactive Demo</h2>
<div class="demo-area">
  <h4>🎮 Live API Fetch</h4>
  <button class="demo-btn" id="fetchBtn" onclick="fetchRandomUser()">Fetch Random User from API</button>
  <div class="demo-output-box" id="asyncOut" style="display:block;font-size:13px;font-family:monospace;">Click the button to fetch data…</div>
</div>
</div>`;

// ===========================
// STUB PAGES for remaining topics
// ===========================
function stubPage(id, title, section, desc, points) {
  PAGES[id] = () =>
    tHead(title, section, desc) +
    `
<h2>Overview</h2>
<p>${desc}</p>
<ul>${points.map((p) => `<li>${p}</li>`).join("")}</ul>
<div class="info-box"><i class="bi bi-info-circle-fill"></i> <span>Full tutorial with examples coming soon. Use the sidebar to explore other topics!</span></div>
</div>`;
}

stubPage(
  "js-operators",
  "Operators",
  "JavaScript",
  "Operators perform calculations, comparisons, and logical checks.",
  [
    "Arithmetic: +, -, *, /, %, **",
    "Comparison: ==, ===, !=, !==, >, <",
    "Logical: &&, ||, !",
    "Assignment: =, +=, -=",
    "Ternary: condition ? a : b",
  ],
);

// ===========================
// NAVIGATION
// ===========================
const ALL_PAGES = ["home", ...TOPICS.map((t) => t.id)];

function loadPage(id) {
  currentPageId = id;

  // Update sidebar active state
  document.querySelectorAll(".topic-link").forEach((el) => {
    el.classList.remove("active");
    if (
      el.getAttribute("onclick") &&
      el.getAttribute("onclick").includes(`'${id}'`)
    ) {
      el.classList.add("active");
      // Auto-open parent category
      const ul = el.closest(".topic-list");
      if (ul) {
        ul.classList.add("open");
        const arrow = document.getElementById("arrow-" + ul.id);
        if (arrow) arrow.classList.add("open");
      }
    }
  });

  // Render content
  const container = document.getElementById("contentInner");
  const fn = PAGES[id];
  if (fn) {
    container.innerHTML = fn();
  } else {
    container.innerHTML = `<div class="tutorial-header"><h1 class="tutorial-title">Coming Soon</h1><p class="tutorial-desc">This topic is being written.</p></div>`;
  }

  // Show/hide prev-next
  const pageNav = document.getElementById("pageNav");
  if (id === "home") {
    pageNav.style.display = "none";
  } else {
    pageNav.style.display = "flex";
    const idx = ALL_PAGES.indexOf(id);
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const navTitle = document.getElementById("pageNavTitle");
    prevBtn.disabled = idx <= 1;
    nextBtn.disabled = idx >= ALL_PAGES.length - 1;
    navTitle.textContent = idx - 1 + " / " + (ALL_PAGES.length - 2) + " topics";
  }

  // Update top nav pill
  const t = TOPICS.find((t) => t.id === id);
  if (t) {
    document.querySelectorAll(".nav-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.section === t.section);
    });
  }

  // Scroll to top
  document.getElementById("mainContent").scrollTop = 0;
  window.scrollTo(0, 0);

  // On mobile, close sidebar
  if (window.innerWidth <= 900) {
    document.getElementById("sidebar").classList.remove("mobile-open");
  }

  return false;
}

function navigatePage(dir) {
  const idx = ALL_PAGES.indexOf(currentPageId);
  const next = ALL_PAGES[idx + dir];
  if (next) loadPage(next);
}

function scrollToSection(sec) {
  const firstTopic = TOPICS.find((t) => t.section === sec);
  if (firstTopic) loadPage(firstTopic.id);
  document.querySelectorAll(".nav-pill").forEach((p) => {
    p.classList.toggle("active", p.dataset.section === sec);
  });
}

// ===========================
// SIDEBAR TOGGLE
// ===========================
function toggleCat(listId) {
  const list = document.getElementById(listId);
  const arrow = document.getElementById("arrow-" + listId);
  list.classList.toggle("open");
  arrow.classList.toggle("open");
}

document.getElementById("sidebarToggle").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  const main = document.getElementById("mainContent");
  if (window.innerWidth <= 900) {
    sidebar.classList.toggle("mobile-open");
  } else {
    sidebar.classList.toggle("collapsed");
    main.classList.toggle("expanded");
  }
});

// ===========================
// SEARCH
// ===========================
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

searchInput.addEventListener("input", () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    searchResults.classList.remove("open");
    return;
  }
  const matches = TOPICS.filter(
    (t) => t.label.toLowerCase().includes(q) || t.cat.toLowerCase().includes(q),
  ).slice(0, 8);
  if (!matches.length) {
    searchResults.classList.remove("open");
    return;
  }
  searchResults.innerHTML = matches
    .map(
      (t) => `
    <div class="search-item" onclick="loadPage('${t.id}');searchInput.value='';searchResults.classList.remove('open')">
      <span class="s-badge ${t.section}">${t.cat}</span>
      ${t.label}
    </div>
  `,
    )
    .join("");
  searchResults.classList.add("open");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-wrap")) {
    searchResults.classList.remove("open");
  }
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    searchResults.classList.remove("open");
    searchInput.value = "";
  }
});

// ===========================
// CODE COPY
// ===========================
function copyCode(btn, code) {
  navigator.clipboard.writeText(code).then(() => {
    btn.classList.add("copied");
    btn.innerHTML = '<i class="bi bi-check-lg"></i> Copied!';
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
    }, 2000);
  });
}

// ===========================
// TRY IT EDITOR
// ===========================
function openTryIt(code) {
  document.getElementById("tryEditor").value = code;
  runCode();
  new bootstrap.Modal(document.getElementById("tryItModal")).show();
}

function runCode() {
  const code = document.getElementById("tryEditor").value;
  const iframe = document.getElementById("tryOutput");
  const doc = iframe.contentDocument || iframe.contentWindow.document;
  doc.open();
  doc.write(code);
  doc.close();
}

// ===========================
// INTERACTIVE HELPERS
// ===========================
// Flexbox playground
function updateFlex() {
  const jc = document.getElementById("jcSelect");
  const ai = document.getElementById("aiSelect");
  const demo = document.getElementById("flexDemo");
  if (!jc || !demo) return;
  demo.style.justifyContent = jc.value;
  demo.style.alignItems = ai.value;
}

// Event logger
function addEvt(type, val) {
  const log = document.getElementById("evtLog");
  if (!log) return;
  const time = new Date().toLocaleTimeString("en", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const line = document.createElement("div");
  line.innerHTML = `<span style="color:#10b981;">[${time}]</span> <span style="color:#60a5fa;">${type}</span>: ${val}`;
  log.insertBefore(line, log.firstChild);
  if (log.children.length > 20) log.removeChild(log.lastChild);
}

// Async demo
async function fetchRandomUser() {
  const btn = document.getElementById("fetchBtn");
  const out = document.getElementById("asyncOut");
  if (!btn || !out) return;
  btn.disabled = true;
  btn.textContent = "⏳ Fetching…";
  out.textContent = "Loading from API…";
  try {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    const u = data.results[0];
    out.innerHTML = `
      Name: ${u.name.first} ${u.name.last}<br>
      Email: ${u.email}<br>
      Location: ${u.location.city}, ${u.location.country}<br>
      Age: ${u.dob.age}<br>
      <em style="color:#9ca3af;font-size:11px;">Source: randomuser.me</em>
    `;
  } catch (e) {
    out.textContent = "Error: " + e.message;
  } finally {
    btn.disabled = false;
    btn.textContent = "Fetch Another User";
  }
}

// ===========================
// INIT
// ===========================
document.addEventListener("DOMContentLoaded", () => {
  loadPage("home");
  // Open first category by default
  document.getElementById("html-topics").classList.add("open");
  document.getElementById("arrow-html-topics").classList.add("open");
});