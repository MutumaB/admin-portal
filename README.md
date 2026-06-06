# React Personal Project Showcase: Administrator Portal

A modern, highly responsive Single Page Application (SPA) designed as an e-commerce catalog administrator portal. Built with semantic HTML, CSS custom properties, and advanced React development methodologies, this layout demonstrates client-side routing, state persistence, live search filtering, and unit testing validation patterns.

## 🚀 Core Features

- **Single Page Routing Engine:** Seamless page-to-page transitions using `react-router-dom` without browser page refreshes.
- **Persistent Global State Data Matrix:** Syncs all modified product attributes directly with the client browser's `localStorage`.
- **Dynamic Search Array Engine:** Instantly evaluates user inputs to filter listed inventory details in real time.
- **Inline Catalog Editing:** Dynamic state selectors swap view fields for utility inputs to adjust unit price allocations on the fly.
- **Integrated Form Validation Blocks:** Safeguards data entries via focus events (`onBlur`) to block empty rows or negative values.
- **Global Theme Engine Switcher:** Switches layout attributes between custom light mode and dark mode palettes.
- **Dynamic Popup Notifications:** Inline toast wrappers emit status notifications for actions like product additions or entry removals.

---

## 📂 Project Architecture

```text
admin-portal/
├── vite.config.js          # Main build pipeline configuration & test hooks
├── package.json            # App manifests, scripts, and production dependencies
├── src/
│   ├── main.jsx            # Application DOM entry-point node loader
│   ├── App.jsx             # Global layout workspace router and unified hooks hub
│   ├── setupTests.js       # Browser environment polyfill layers for testing runner pipelines
│   ├── styles/
│   │   ├── global.css      # Core style variables, resets, themes, and global layout classes
│   │   └── components.css  # Granular layouts for the navigation bar, product grid dashboard, and form cards
│   ├── components/
│   │   ├── Navbar.jsx      # Navigation header assembly with global dark-theme actions button
│   │   └── ToastContainer.jsx # Floating display tray to render dynamic popup alert rows
│   ├── pages/
│   │   ├── Landing.jsx     # Introductory welcome component containing a gateway call-to-action
│   │   ├── AddProduct.jsx  # Registry intake component with form verification loops
│   │   └── Products.jsx    # Real-time search panel displaying product layouts and controls
│   └── __tests__/
│       └── AddProduct.test.jsx # Integration test suite to evaluate form behaviors
```

---

## 🛠️ Installation & Setup Commands

Ensure you have [Node.js](https://nodejs.org) installed on your machine before following these setup steps:

### 1. Clone or Extract Your Repository Workspace
```bash
cd admin-portal
```

### 2. Install Project Dependencies
Run this command to fetch your core dependencies alongside runtime test emulation tools:
```bash
npm install
```

### 3. Run the Local Development Hot-Reload Server
```bash
npm run dev
```
Once initialized, open your browser and navigate to the address displayed in your terminal (typically `http://localhost:5173`).

---

## 🧪 Testing and Quality Control Suites

Component layout scripts are evaluated inside a simulated browser ecosystem utilizing Vitest and React Testing Library.

### Execute Automated Validation Tests
Run the following script command to track validation checks, state alterations, and UI behaviors:
```bash
npx vitest
```

### What Is Evaluated in the Test Suite?
- Form submission validation states when inputs are blank or formatted incorrectly.
- Blocking of invalid or empty mock payload submissions to child callbacks.
- Verification that browser context items like `localStorage` function properly without errors.

---

## 💻 Tech Stack & Design Architecture

- **Bundler and Framework Engine:** [Vite](https://js.dev) + [React 18](https://react.dev)
- **Client Routing Pipeline:** [React Router DOM v6](https://reactrouter.com)
- **Visual Stylesheets:** Vanilla CSS custom structural properties with grid layout patterns.
- **Unit Testing Runner Ecosystem:** [Vitest](https://vitest.dev) + [React Testing Library](https://testing-library.com)
- **Testing DOM Simulator Hook:** `jsdom`
