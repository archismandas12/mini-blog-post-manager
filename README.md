# 📝 Mini Blog Post Manager

A full-stack mini blog application where you can create, view, and delete blog posts. Built with a modern tech stack featuring a FastAPI backend and a React + TypeScript frontend.

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Python** | Backend language |
| **FastAPI** | Web framework (async-ready, auto docs) |
| **Pydantic** | Request/response validation |
| **Uvicorn** | ASGI server |

### Frontend
| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Vite** | Build tool & dev server |
| **TailwindCSS v4** | Utility-first CSS framework |
| **Axios** | HTTP client |

---

## 📁 Project Structure

```
root/
├── backend/
│   ├── main.py          # FastAPI app with CRUD endpoints
│   └── schemas.py       # Pydantic models
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   │   ├── Loader.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── PostCard.tsx
│   │   │   ├── PostForm.tsx
│   │   │   ├── PostList.tsx
│   │   │   └── Toast.tsx
│   │   ├── api.ts       # Axios API client
│   │   ├── types.ts     # TypeScript interfaces
│   │   ├── App.tsx      # Root component
│   │   ├── main.tsx     # Entry point
│   │   └── index.css    # TailwindCSS v4 entry
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.10+** installed
- **Node.js 18+** and **npm** installed

---

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   pip install fastapi uvicorn
   ```

3. **Run the server:**
   ```bash
   uvicorn main:app --reload
   ```

   The API will be available at **http://localhost:8000**.  
   Interactive docs are at **http://localhost:8000/docs**.

---

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the dev server:**
   ```bash
   npm run dev
   ```

   The app will be available at **http://localhost:5173**.

---

## 📡 API Endpoints

| Method | Endpoint | Description | Status |
|---|---|---|---|
| `GET` | `/posts` | Retrieve all posts | `200 OK` |
| `POST` | `/posts` | Create a new post | `201 Created` |
| `DELETE` | `/posts/{id}` | Delete a post by ID | `200 OK` / `404 Not Found` |

---

## ✨ Features

- **Create Posts** — Form with title & body validation
- **View Posts** — Responsive card grid layout
- **Delete Posts** — Optimistic UI updates with rollback on failure
- **Dark Mode** — Toggle between light and dark themes (persisted in localStorage)
- **Toast Notifications** — Success/error feedback with auto-dismiss
- **Loading Spinner** — Shown while fetching data
- **Error Handling** — Inline alerts when the API is unreachable
- **Responsive Design** — Works on mobile, tablet, and desktop

---

## 📄 License

This project is for educational and demonstration purposes.
