import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';

const guideHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>PESO — Project Proposal Defense Guide</title>
  <style>
    @page {
      size: A4;
      margin: 14mm 16mm 14mm 16mm;
    }
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #111215;
      background-color: #FFFFFF;
      line-height: 1.5;
      font-size: 10.5pt;
    }

    /* Header Banner */
    .header-banner {
      border-bottom: 2.5px solid #111215;
      padding-bottom: 12px;
      margin-bottom: 18px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .app-title-group h1 {
      font-size: 24pt;
      font-weight: 800;
      letter-spacing: -0.5px;
      line-height: 1;
      color: #111215;
    }
    .app-title-group .sub {
      font-size: 11pt;
      font-weight: 700;
      color: #0B6E4F;
      margin-top: 4px;
    }
    .meta-tag {
      font-family: "Courier New", Courier, monospace;
      font-size: 8.5pt;
      font-weight: 700;
      background: #E6F4EF;
      color: #0B6E4F;
      padding: 4px 8px;
      border: 1px solid #0B6E4F;
      text-align: right;
    }

    /* Section Styling */
    h2 {
      font-size: 13pt;
      font-weight: 800;
      color: #111215;
      border-left: 4.5px solid #0B6E4F;
      padding-left: 8px;
      margin-top: 16px;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    h3 {
      font-size: 11pt;
      font-weight: 700;
      color: #111215;
      margin-top: 10px;
      margin-bottom: 4px;
    }
    p {
      margin-bottom: 8px;
      color: #2D3139;
    }
    ul, ol {
      margin-left: 18px;
      margin-bottom: 10px;
    }
    li {
      margin-bottom: 4px;
      color: #2D3139;
    }
    strong {
      color: #111215;
    }

    /* Visual Callout Boxes */
    .callout {
      background: #F6F5F0;
      border: 1.5px solid #111215;
      box-shadow: 3px 3px 0px #111215;
      padding: 10px 14px;
      margin: 10px 0 14px;
    }
    .callout--emerald {
      border-color: #0B6E4F;
      box-shadow: 3px 3px 0px #0B6E4F;
      background: #F0FDF8;
    }
    .callout-title {
      font-weight: 800;
      font-size: 10.5pt;
      color: #0B6E4F;
      margin-bottom: 4px;
      text-transform: uppercase;
      letter-spacing: 0.3px;
    }

    /* Formula Block */
    .formula-box {
      font-family: "Courier New", Courier, monospace;
      background: #111215;
      color: #F6F5F0;
      padding: 10px 14px;
      border-radius: 4px;
      margin: 10px 0;
      font-size: 9.5pt;
      line-height: 1.6;
    }
    .formula-box .highlight {
      color: #10B981;
      font-weight: bold;
    }

    /* Tables */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0 14px;
      font-size: 9.5pt;
    }
    th, td {
      border: 1px solid #C5C2B8;
      padding: 6px 10px;
      text-align: left;
    }
    th {
      background: #111215;
      color: #FFFFFF;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 8.5pt;
      letter-spacing: 0.4px;
    }
    tr:nth-child(even) td {
      background: #F9F8F5;
    }

    /* Q&A Cards */
    .qa-card {
      border: 1px solid #DCD8CE;
      border-left: 4px solid #111215;
      padding: 8px 12px;
      margin-bottom: 8px;
      background: #FAFAFA;
      page-break-inside: avoid;
    }
    .qa-card.accent {
      border-left-color: #0B6E4F;
    }
    .qa-q {
      font-weight: 800;
      color: #111215;
      font-size: 10pt;
      margin-bottom: 3px;
    }
    .qa-a {
      font-size: 9.5pt;
      color: #333;
    }

    .page-break {
      page-break-before: always;
    }
    .badge {
      display: inline-block;
      font-size: 8pt;
      font-weight: 700;
      background: #E6F4EF;
      color: #0B6E4F;
      padding: 1px 6px;
      border-radius: 3px;
      border: 1px solid #0B6E4F;
      vertical-align: middle;
    }
  </style>
</head>
<body>

  <!-- HEADER -->
  <div class="header-banner">
    <div class="app-title-group">
      <h1>PESO</h1>
      <div class="sub">Personal Expense &amp; Spending Organizer</div>
    </div>
    <div class="meta-tag">
      PROJECT PROPOSAL DEFENSE GUIDE<br>
      Full-Stack Web, iOS &amp; Android PWA
    </div>
  </div>

  <!-- SECTION 1: WHAT IS THIS APP & PURPOSE -->
  <h2>1. What is this App &amp; What is its Purpose?</h2>
  <div class="callout callout--emerald">
    <div class="callout-title">The One-Sentence Elevator Pitch (Memorize this for the Panel)</div>
    <p style="margin: 0; font-size: 10pt;">
      <strong>"PESO is a lightweight, mobile-first student cash budgeting app that prevents students from running out of allowance by calculating their safe daily spending limit and locking savings for school projects."</strong>
    </p>
  </div>

  <h3>The Real-World Problem It Solves:</h3>
  <ul>
    <li><strong>The Student Dilemma:</strong> Most college and high school students receive their allowance in physical cash (weekly or monthly). By Monday or Tuesday, they spend without tracking, and by Thursday or Friday, they are completely broke (<em>"Petsa de Peligro"</em>).</li>
    <li><strong>Existing Apps Are Not Built for Students:</strong> Apps like GCash or banking apps focus on bank accounts, credit, and digital loans. Other budget apps (like Money Lover or YNAB) are complicated, require credit cards, or put features behind paid subscriptions.</li>
    <li><strong>The Solution:</strong> PESO focuses <strong>100% on cash flow and student survival</strong>. It tells the student: <em>"Here is how much cash you can spend today so your money lasts until the next allowance day."</em></li>
  </ul>

  <!-- SECTION 2: HOW IT WORKS (THE CORE MECHANISM) -->
  <h2>2. How the App Works (Core Mechanism)</h2>
  <p>The app operates on three simple mathematical rules that make budget tracking easy and fail-proof:</p>

  <div class="formula-box">
    1. <span class="highlight">Total Net Balance</span> = Starting Cash + Total Allowance Added - Total Expenses Logged<br>
    2. <span class="highlight">Spendable Pocket Cash</span> = Total Net Balance - Total Locked Savings Goals<br>
    3. <span class="highlight">Safe-to-Spend Today</span> = Spendable Pocket Cash ÷ Remaining Days in the Cycle
  </div>

  <p><strong>Simple Example you can explain to the Panel:</strong></p>
  <ul>
    <li>Suppose Maria has <strong>₱1,000 cash</strong> left for the next <strong>5 days</strong>.</li>
    <li>Her base safe spending pace is <strong>₱200 per day</strong> (₱1,000 ÷ 5 days).</li>
    <li>If Maria decides to lock <strong>₱300</strong> for her upcoming <em>Thesis Printing</em> savings goal, the app automatically subtracts that ₱300 from her available pocket cash.</li>
    <li>Her spendable cash is now <strong>₱700</strong>. Her new safe-to-spend is <strong>₱140 per day</strong> (₱700 ÷ 5 days).</li>
    <li><strong>Result:</strong> Maria will not accidentally spend her thesis money on snacks or coffee!</li>
  </ul>

  <!-- SECTION 3: KEY FEATURES -->
  <h2>3. Key Features of PESO</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 28%;">Feature</th>
        <th>What it does and why it matters for students</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Daily Allowance Coach</strong></td>
        <td>Displays the exact <strong>"Safe to Spend Today"</strong> amount on the home screen in real-time, adapting automatically every day.</td>
      </tr>
      <tr>
        <td><strong>Locked Savings Goals</strong></td>
        <td>Acts like a digital piggy bank. Protects emergency clinic funds, tuition deposits, or lab kit funds by deducting them from spendable balance.</td>
      </tr>
      <tr>
        <td><strong>1-Tap Quick Fill</strong></td>
        <td>Buttons for common student campus expenses (Canteen ₱85, Jeep/LRT ₱30, Printing ₱25, Coffee ₱65, School Supplies ₱60). Fast logging with 1 click.</td>
      </tr>
      <tr>
        <td><strong>Category Limits &amp; Alerts</strong></td>
        <td>Categories (Food, Transit, Academic, Dorm, Leisure). Visual color bars: Green (Good), Yellow (80% reached), Red (Over limit).</td>
      </tr>
      <tr>
        <td><strong>Receipt &amp; CSV Export</strong></td>
        <td>Generates a clean itemized receipt image (.PNG) and downloadable CSV report to show parents or proof of expenses.</td>
      </tr>
      <tr>
        <td><strong>1-Click Student Demo</strong></td>
        <td>Allows panel members or teachers to test the full system instantly with realistic Philippine Peso sample data without registering.</td>
      </tr>
    </tbody>
  </table>

  <!-- PAGE BREAK FOR PAGE 2 -->
  <div class="page-break"></div>

  <!-- SECTION 4: TECHNOLOGIES, FRAMEWORKS & LANGUAGES -->
  <h2>4. Technologies, Frameworks &amp; Languages Used</h2>
  <p>When the panel asks <em>"What tech stack did you use and why?"</em>, here is the clean, direct breakdown:</p>

  <table>
    <thead>
      <tr>
        <th style="width: 24%;">Layer / Component</th>
        <th style="width: 28%;">Technology / Framework</th>
        <th>Purpose &amp; Defense Justification</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Frontend Language</strong></td>
        <td><strong>JavaScript (ES Modules) + HTML5 + Modern CSS3</strong></td>
        <td>Standard web languages. No heavy runtime overhead, resulting in lightning-fast load times on cheap budget smartphones.</td>
      </tr>
      <tr>
        <td><strong>UI Architecture &amp; Design System</strong></td>
        <td><strong>Modular Renderers + Tactile Paper Design System</strong></td>
        <td>Clean component-based architecture (<code>js/renderers.js</code>) using warm paper colors (<code>#F6F5F0</code>), carbon ink, and Bangko Sentral Emerald.</td>
      </tr>
      <tr>
        <td><strong>Mobile Framework</strong></td>
        <td><strong>Capacitor 7 (@capacitor/core)</strong></td>
        <td>Cross-platform framework that wraps the web app into native <strong>Android (.APK)</strong> and <strong>iOS (.IPA / Xcode)</strong> mobile packages with one codebase.</td>
      </tr>
      <tr>
        <td><strong>Offline &amp; Installability</strong></td>
        <td><strong>Progressive Web App (PWA) + Service Worker (sw.js)</strong></td>
        <td>Allows the app to be installed directly on home screens without an app store, and works <strong>100% offline</strong> when students have no internet.</td>
      </tr>
      <tr>
        <td><strong>Direct iOS Installer</strong></td>
        <td><strong>Apple WebClip (.mobileconfig)</strong></td>
        <td>Allows iPhone users to install the app full-screen without paying Apple's ₱5,000/year developer account fee.</td>
      </tr>
      <tr>
        <td><strong>Backend Server</strong></td>
        <td><strong>Node.js (HTTP / REST API)</strong></td>
        <td>Lightweight standalone backend server (<code>server/server.mjs</code>) serving static files and database sync endpoints.</td>
      </tr>
      <tr>
        <td><strong>Database</strong></td>
        <td><strong>SQLite (node:sqlite DatabaseSync)</strong></td>
        <td>Embedded relational database (<code>data/peso.sqlite</code>). Zero configuration, portable, fast WAL mode (Write-Ahead Logging), and relational integrity.</td>
      </tr>
      <tr>
        <td><strong>Data Persistence</strong></td>
        <td><strong>LocalStorage + SQLite Synchronization</strong></td>
        <td>Dual-layer storage: LocalStorage handles offline instant UI updates on the phone; SQLite stores permanent multi-user relational records.</td>
      </tr>
    </tbody>
  </table>

  <!-- SECTION 5: DATABASE ARCHITECTURE -->
  <h2>5. Database Schema (SQLite Structure)</h2>
  <p>The backend SQLite database (<code>data/peso.sqlite</code>) uses 5 clean relational tables:</p>
  <ul>
    <li><strong><code>users</code></strong>: Stores student profiles (email, full name, student ID, password hash, allowance cycle).</li>
    <li><strong><code>ledgers</code></strong>: Stores financial balances (initial cash, spendable balance, locked savings, total net balance, budget period).</li>
    <li><strong><code>transactions</code></strong>: Stores all income/expenses (reference ID, amount, category, title, date, notes).</li>
    <li><strong><code>savings_goals</code></strong>: Stores student savings vaults (target amount, locked escrow amount, target deadline).</li>
    <li><strong><code>audit_logs</code></strong>: Immutable audit trail logging every financial action and balance change for accountability.</li>
  </ul>

  <!-- SECTION 6: COMMON DEFENSE QUESTIONS & DIRECT ANSWERS -->
  <h2>6. Likely Panel Defense Questions &amp; Direct Answers</h2>

  <div class="qa-card accent">
    <div class="qa-q">Q1: Why focus on cash instead of GCash or digital banks?</div>
    <div class="qa-a"><strong>Answer:</strong> In the Philippines, daily campus life—jeepney fares, tricycles, university canteen meals, photocopy centers, and boarding house utilities—is still overwhelmingly transacted in physical cash. When cash is in a student's pocket, it is easy to spend without noticing. PESO gives students visibility over their cash before it disappears.</div>
  </div>

  <div class="qa-card">
    <div class="qa-q">Q2: Does the app need internet to work?</div>
    <div class="qa-a"><strong>Answer:</strong> No. Through its custom Service Worker and local browser caching, PESO is an <strong>Offline-First PWA</strong>. A student riding a jeepney or inside a classroom with no Wi-Fi or mobile data can open the app and log expenses. When they connect to the internet, it can sync with the SQLite database.</div>
  </div>

  <div class="qa-card accent">
    <div class="qa-q">Q3: How is this different from typing in Excel or Google Sheets?</div>
    <div class="qa-a"><strong>Answer:</strong> Spreadsheets are passive and difficult to use on small phone screens while walking or in a line. More importantly, spreadsheets only record what you already spent. PESO is proactive: its <em>Daily Allowance Coach</em> calculates your safe-to-spend limit in real-time, and its <em>Locked Savings Escrow</em> blocks you from spending reserved funds.</div>
  </div>

  <div class="qa-card">
    <div class="qa-q">Q4: How do you prevent users from cheating the system or entering negative values?</div>
    <div class="qa-a"><strong>Answer:</strong> The app has strict validation and an immutable ledger state machine (<code>test-ledger.mjs</code>). Input fields enforce positive numbers (min ₱0.01), savings allocations cannot exceed spendable cash, and every transaction generates a unique reference ID (e.g. <code>TXN-123456</code>) with an audit trail.</div>
  </div>

  <div class="qa-card accent">
    <div class="qa-q">Q5: How can groupmates or panel members install this on their phone right now?</div>
    <div class="qa-a"><strong>Answer:</strong> Open the deployed link (or scan the QR code in the app). On Android, tap "Install App" or "Add to Home Screen". On iPhone, open in Safari, tap "Share", and tap "Add to Home Screen" or download the <code>.mobileconfig</code> profile. It runs full-screen like a native app.</div>
  </div>

</body>
</html>
`;

fs.writeFileSync('GUIDE/guide-preview.html', guideHtml, 'utf8');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const debugPort = 9260;

const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  `--remote-debugging-port=${debugPort}`,
  'about:blank'
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);

try {
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json`)).json();
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res) => (ws.onopen = res));

  let id = 1;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const d = JSON.parse(ev.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d);
      pending.delete(d.id);
    }
  };
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = id++;
      pending.set(i, res);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send('Page.enable');
  const fullHtmlPath = path.resolve('GUIDE', 'guide-preview.html').replace(/\\/g, '/');
  await send('Page.navigate', { url: `file:///${fullHtmlPath}` });
  await sleep(800);

  const pdf = await send('Page.printToPDF', {
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false
  });

  const pdfBuffer = Buffer.from(pdf.result.data, 'base64');
  fs.writeFileSync('GUIDE/PESO_Proposal_Defense_Guide.pdf', pdfBuffer);
  fs.writeFileSync('GUIDE/GUIDE.pdf', pdfBuffer);
  fs.writeFileSync('GUIDE.pdf', pdfBuffer);

  console.log('Successfully generated:');
  console.log(' - GUIDE/PESO_Proposal_Defense_Guide.pdf (' + pdfBuffer.length + ' bytes)');
  console.log(' - GUIDE/GUIDE.pdf');
  console.log(' - GUIDE.pdf');
  ws.close();
} finally {
  chrome.kill();
}
