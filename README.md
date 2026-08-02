# ⚡ Task Flow — React State Management App

A feature-rich React application demonstrating **Context API** and **Redux Toolkit** for state management. Built with Vite, React 19, and modern UI design.

🔗 **Live Demo**: [https://react-to-do-task-new-frontend.vercel.app]()

---

## 📸 Features

- **🎨 Theme Toggle** — Dark/Light mode via Context API with localStorage persistence
- **🔐 Authentication** — Fake login/logout flow using Context API + `useReducer`
- **✅ Todo Management** — Full CRUD with Redux Toolkit (`createSlice`)
- **👥 Users Directory** — Async API fetching with `createAsyncThunk` from JSONPlaceholder
- **🔍 Smart Filters** — All / Active / Completed filter via Redux state
- **📱 Responsive** — Glassmorphism UI that works on all screen sizes

---

## 🏗️ Architecture

### Context API (Shared UI State)

| Context | Pattern | Purpose |
|---------|---------|---------|
| `ThemeContext` | `createContext` + `useState` | Dark/light theme toggle with localStorage |
| `AuthContext` | `createContext` + `useReducer` | Authentication state with login/logout actions |

### Redux Toolkit (Application State)

| Slice | Key Features | Purpose |
|-------|-------------|---------|
| `todosSlice` | `createSlice`, reducers, selectors | Todo CRUD + filter management |
| `usersSlice` | `createAsyncThunk`, `extraReducers` | Async API calls with loading/error/success states |

---

## 🛠️ Tech Stack

- **React 19** — UI library
- **Redux Toolkit** — State management with `createSlice` & `createAsyncThunk`
- **React Redux** — React bindings (`Provider`, `useSelector`, `useDispatch`)
- **React Router DOM** — Client-side routing
- **Vite** — Build tool & dev server
- **Vanilla CSS** — Custom design system with CSS variables

---

## 📁 Project Structure

```
src/
├── main.jsx                    # Entry — wraps with all providers
├── App.jsx                     # Layout shell with routing
├── index.css                   # Design system (dark/light themes)
├── context/
│   ├── ThemeContext.jsx         # Context API — theme toggle
│   └── AuthContext.jsx          # Context API — auth with useReducer
├── redux/
│   ├── store.js                # Redux store (configureStore)
│   ├── todosSlice.js           # Slice #1 — todos CRUD
│   └── usersSlice.js           # Slice #2 — async API (createAsyncThunk)
└── components/
    ├── Navbar.jsx               # Navigation bar
    ├── ThemeToggle.jsx          # Theme switch (consumes ThemeContext)
    ├── AuthBar.jsx              # Login/logout (consumes AuthContext)
    ├── TodoForm.jsx             # Add todo (dispatches Redux action)
    ├── TodoFilter.jsx           # Filter tabs (dispatches Redux action)
    ├── TodoList.jsx             # Todo list (reads from Redux store)
    ├── TodoItem.jsx             # Single todo card (dispatches Redux actions)
    └── UsersPanel.jsx           # Users grid (createAsyncThunk demo)
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# Clone the repository
git clone https://github.com/ImranTahir673/react-state-management-app.git
cd react-state-management-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## ✅ Acceptance Criteria

| Criteria | Status |
|----------|--------|
| Built an app using Context API for shared state | ✅ ThemeContext + AuthContext |
| Created a Redux store with at least 2 slices | ✅ todosSlice + usersSlice |
| Used `createAsyncThunk` for an API call | ✅ `fetchUsers` → JSONPlaceholder API |

---

## 📚 Learning Resources

- [Context API in React](https://www.youtube.com/watch?v=aL6PBTtdt40&list=PLSsAz5wf2lkK4BMTGofyd1JEryLwZG0Lf)
- [Redux Toolkit Crash Course](https://www.youtube.com/watch?v=1i04-A7kfFI)

---

## 📝 License

This project is part of the **DevWeekends Fellowship** program.
