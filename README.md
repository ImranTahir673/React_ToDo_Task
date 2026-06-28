# 🌟 Task Flow — Premium React To-Do Application

**Task Flow** is a high-performance, single-page React To-Do application built on top of the modern **Vite** toolchain. It features a premium, responsive glassmorphic dark-theme UI, robust input validation, and local storage synchronization to ensure tasks persist across browser reloads.

---

## ✨ Features

- 🎨 **Premium Glassmorphic Design**: A visually stunning UI featuring smooth gradient headers, customized checkbox animations, glow-on-focus input states, and transition animations for addition and removal.
- 💾 **Local Storage Synchronization**: Tasks are automatically saved to the browser's `localStorage` via a `useEffect` hook and reloaded on page refresh using lazy state initialization.
- 📊 **Active vs. Completed Partitioning**: Dynamically filters and groups items. Completed tasks automatically move to the bottom under a dedicated "Completed" section complete with a dynamic task count badge.
- ⚠️ **Form Validation**: Clean validation error feedback preventing empty or whitespace-only submissions.
- 📱 **Fully Responsive Layout**: Optimizes layout seamlessly across mobile, tablet, and desktop viewports.
- ⚡ **React Performance Best Practices**: Built completely with functional components, proper list mapping using unique string IDs (e.g. `crypto.randomUUID()`), and strict prop drilling.

---

## 🛠️ Tech Stack

- **Framework**: React 19 (Functional Components)
- **Build Tool**: Vite 8
- **Styling**: Vanilla CSS (CSS Custom Properties, Flexbox, Keyframes, Media Queries)
- **Icons**: Custom Inline SVGs
- **Data Persistence**: HTML5 LocalStorage API

---

## 📂 Project Structure

```text
react-todo-task/
├── public/                 # Static assets
├── src/
│   ├── components/
│   │   ├── TodoForm.jsx    # Input validation & submission form
│   │   ├── TodoItem.jsx    # Individual task card (checkbox & delete)
│   │   └── TodoList.jsx    # List renderer (handles empty state & partitioning)
│   ├── App.jsx             # Root container, hooks, & state handlers
│   ├── index.css           # Global layout & custom styling system
│   └── main.jsx            # React root mount point
├── index.html              # HTML entry point
├── package.json            # Scripts & dependencies
└── vite.config.js          # Vite bundler configurations
```

---

## 🚀 Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Clone the repository & Navigate to directory
```bash
git clone <your-repo-url>
cd react-todo-task
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open **http://localhost:5173** in your browser to view the application.

### 4. Build for Production
```bash
npm run build
```
This builds the production-ready assets into the `dist/` directory.

---

## 📝 License
This project is open-source and available under the MIT License.
