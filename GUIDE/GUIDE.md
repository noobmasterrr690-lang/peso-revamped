# PESO — Project Proposal Defense Guide
**Personal Expense & Spending Organizer**  
*Student Cash Allowance & Budgeting App (Full-Stack Web, iOS & Android PWA)*

---

## 1. What is this App & What is its Purpose?

> **The One-Sentence Pitch (Memorize this for the Panel):**  
> *"PESO is a lightweight, mobile-first student cash budgeting app that prevents students from running out of allowance by calculating their safe daily spending limit and locking savings for school projects."*

### The Problem It Solves:
1. **The Student Dilemma:** Most college and high school students receive their allowance in physical cash (weekly or monthly). By Monday or Tuesday, they spend without tracking, and by Thursday or Friday, they are completely broke (*"Petsa de Peligro"*).
2. **Existing Apps Are Not Built for Students:** Apps like GCash or mobile banking focus on bank accounts, credit cards, or loans. Other budget apps (like Money Lover or YNAB) are complicated, require credit cards, or hide features behind paid subscriptions.
3. **The Solution:** PESO is built **100% for student cash flow**. It answers the single most important question a student has every morning:  
   👉 **"How much cash can I safely spend today so my money lasts until my next allowance?"**

---

## 2. How the App Works (The 3 Core Formulas)

The whole system runs on 3 simple, fail-proof accounting rules:

```text
1. Total Net Balance     = Starting Cash + Total Allowance Inflows - Total Expenses Logged
2. Spendable Pocket Cash = Total Net Balance - Total Locked Savings Goals
3. Safe-to-Spend Today   = Spendable Pocket Cash ÷ Remaining Days in the Cycle
```

### Direct Example to Tell Your Panel / Groupmates:
* Suppose Maria has **₱1,000 cash** left for the next **5 days**.
* Her basic safe spending pace is **₱200 per day** (`₱1,000 ÷ 5 days`).
* If Maria locks **₱300** into her **"Thesis Printing"** savings goal, the app automatically deducts that ₱300 from her available pocket cash.
* Her spendable cash is now **₱700**. Her new safe-to-spend is **₱140 per day** (`₱700 ÷ 5 days`).
* **Result:** Maria is prevented from accidentally spending her thesis printing money on snacks or iced coffee!

---

## 3. Key Features of PESO

| Feature | What it does and why it matters |
| :--- | :--- |
| **Daily Allowance Coach** | Shows the live **"Safe to Spend Today"** amount on the home screen, updating automatically every day. |
| **Locked Savings Vaults** | A digital piggy bank. Protects money for thesis, lab manuals, dorm emergencies, or tuition by deducting it from daily cash. |
| **1-Tap Quick Fill** | Instant 1-tap buttons for real student expenses (Canteen ₱85, Jeep/LRT ₱30, Printing ₱25, Coffee ₱65, School Supplies ₱60). Fast logging with no typing needed. |
| **Category Limits & Alerts** | Categorizes spending (Food, Transit, Academic, Dorm, Leisure). Visual indicators: Green (On track), Yellow (80% reached), Red (Over limit). |
| **Receipt & CSV Export** | Generates an itemized printable receipt image (`.PNG`) and downloadable CSV report to show parents proof of expenses. |
| **1-Click Student Demo Mode** | Teachers and panel members can test the full app immediately with realistic Philippine Peso data without having to sign up. |

---

## 4. Technologies, Frameworks & Languages Used

| Layer / Component | Technology Used | Why we used it (Defense Justification) |
| :--- | :--- | :--- |
| **Frontend Languages** | **HTML5, CSS3, JavaScript (ES6 Modules)** | Standard modern web technologies. Extremely fast, lightweight, and runs smoothly on budget smartphones. |
| **UI Design System** | **Tactile Paper & Editorial Ledger Design** | Clean retro-modern aesthetic (`#F6F5F0` Warm Paper, `#111215` Carbon Ink, `#0B6E4F` Emerald) with zero blurry glassmorphism. |
| **Component Bridge** | **React 19 (`react`, `react-dom`)** | Modern declarative UI component library available for scalable modular widgets. |
| **Cross-Platform Mobile** | **Capacitor 7 (`@capacitor/core`, `@capacitor/cli`)** | Wraps our web app into native **Android (`.apk`)** and **iOS (`.ipa` / Xcode)** projects from a single codebase. |
| **Offline App (PWA)** | **Progressive Web App + Service Worker (`sw.js`)** | Allows the app to be installed onto phones and work **100% offline without internet**. |
| **Direct iOS Installer** | **Apple Configuration Profile (`.mobileconfig`)** | Lets iPhone users install the app full-screen without needing a ₱5,000/year Apple Developer account. |
| **Backend Server** | **Node.js (ES Modules)** | Lightweight local/cloud server (`server/server.mjs`) providing REST APIs and static file delivery. |
| **Database** | **SQLite (`node:sqlite` DatabaseSync)** | Embedded relational database (`data/peso.sqlite`). Fast WAL mode (Write-Ahead Logging), ACID compliant, and zero setup. |
| **Storage Architecture** | **Dual Storage (LocalStorage + SQLite)** | LocalStorage gives instant zero-lag UI updates offline; SQLite provides permanent relational multi-user data storage. |

---

## 5. Database Schema (SQLite Tables)

Located in `data/peso.sqlite` with 5 relational tables:
1. **`users`** — Student account info (email, full name, student ID, password hash, cycle).
2. **`ledgers`** — Student balances (initial cash, spendable cash, locked savings, total net balance).
3. **`transactions`** — Itemized expenses and allowance inflows (reference ID, amount, category, title, date).
4. **`savings_goals`** — Student savings goals (goal name, target amount, locked amount, deadline).
5. **`audit_logs`** — Audit trail recording every transaction and balance change for accountability.

---

## 6. Likely Proposal Defense Questions & Simple Answers

### Q1: Why physical cash? Don't most students use GCash?
> **Answer:** *"While students often receive remittances digitally, daily student life in the Philippines—jeepney/tricycle fares, university canteens, photocopy centers, and dorm utilities—still relies heavily on physical cash. When cash is inside a pocket, it is easy to spend without noticing. PESO gives students visibility over their cash so it doesn't just disappear."*

### Q2: Does the app need internet to work?
> **Answer:** *"No. PESO is built as an Offline-First Progressive Web App (PWA) with a Service Worker. A student riding a jeepney or eating in a basement canteen with zero Wi-Fi or mobile data can still open the app and log expenses. It stores everything locally and syncs with SQLite when connected."*

### Q3: What is the difference between this and ordinary note-taking or Excel?
> **Answer:** *"Spreadsheets and notes are passive—they only record what you already spent. PESO is proactive: its Daily Allowance Coach calculates your safe daily limit in real-time, and its Locked Savings Vault deducts project money from your wallet so you are stopped before you run out of cash."*

### Q4: How is data protected?
> **Answer:** *"Each student has their own isolated account. In our SQLite database, all data is tied to the student's unique account with foreign key constraints, positive-amount validation, and an immutable audit log for every transaction."*

### Q5: How can groupmates or panel members install and test it right now?
> **Answer:** *"They can open our live link (or scan the QR code in the app). On Android, tap 'Install App'. On iPhone, tap 'Share' then 'Add to Home Screen' or install the .mobileconfig profile. They can also tap 'Enter Student Demo Mode' to test the full system with 1 click without registering."*
