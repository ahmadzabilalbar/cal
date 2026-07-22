# 📅 2026 Malaysia & Kedah Calendar & Event Planner

A modern, fluid, interactive standalone web application for tracking dates, holidays, and events throughout 2026 in Malaysia (Kedah State). Built with modern glassmorphism UI principles, CSS variables, dark/light theme switching, and client-side data persistence.

---

## ✨ Features

- **Fluid Grid Layout**: Automatically scales across mobile, tablet, and desktop screens using responsive CSS grid layouts.
- **Kedah Workweek & Weekend Structure**: Week starts on **Sunday**, with **Friday and Saturday** highlighted as official weekend days.
- **Glassmorphic Aesthetic**: Designed with modern typography (Google Fonts *Outfit* & *Inter*), glowing gradient accents, and dark/light mode toggling.
- **Interactive Event Management**:
  - Click on any day to open a side drawer to view, add, or delete events.
  - Automatically highlights days with events (glowing blue dots) and holidays (amber badges).
- **2026 Malaysian & Kedah Holidays**: Pre-loaded with official 2026 Malaysian National public holidays and Kedah State holidays (Israk dan Mikraj, Hari Thaipusam, Awal Ramadan, Hari Keputeraan Sultan Kedah, Hari Raya Qurban 2nd day, etc.).
- **Persistent Data**: Stores all created events in the browser using `localStorage`.
- **Global Search**: Search holidays and custom events instantly. Selecting a search result scrolls directly to that date card.
- **Backup Export & Import**: Easily backup your calendar data to a `.json` file or restore it from an existing backup.
- **Print Optimization**: Print-ready CSS (`@media print`) formats the 12-month calendar into a clean print layout for physical paper export.
- **Jump to Today**: Quick control button automatically scrolls and highlights the current date (with animated pulse glow).

---

## 🚀 Quick Start

Since this is a **standalone web application**, no complex build steps or dependencies are required.

### 1. Run Locally
- Simply double-click [`index.html`](file:///c:/xampp/htdocs/cal/index.html) to open it in any web browser (Chrome, Firefox, Edge, Safari).
- Alternatively, serve it via XAMPP, Nginx, Apache, or VS Code Live Server at `http://localhost/cal/`.

### 2. Deploying to GitHub Pages
1. Push the project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial 2026 calendar commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.name.git
   git push -u origin main
   ```
2. In your GitHub repository, go to **Settings** > **Pages**.
3. Under **Build and deployment**, select `Deploy from a branch`.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.
5. Your calendar will be live at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`.

---

## 🛠️ Technology Stack

- **HTML5**: Semantic markup, modal overlays, accessibility structure.
- **CSS3**: Vanilla CSS with custom variables, CSS Grid, Flexbox, glassmorphism filters (`backdrop-filter`), keyframe animations, and `@media print` rules.
- **JavaScript (ES6)**: Vanilla JS, DOM manipulation, LocalStorage API, FileReader & Blob export utilities.
- **FontAwesome & Google Fonts**: Icons & typography loaded via CDN.

---

## 📂 File Structure

```text
cal/
├── index.html        # Main standalone HTML/CSS/JS application
└── README.md         # Documentation & setup guide
```

---

## 🔒 Data & Privacy

All events and notes created in this application remain **100% private and local to your browser**. No external backend server or database tracking is involved unless you explicitly set up GitHub API sync.
