// New: App is now the route map. It replaced the Vite starter page
// (dynamic-routing still has the Vite starter in its App.jsx, so this part is new)
// Routes picks ONE Route whose path matches the URL and shows its element
// Recycled from dynamic-routing: react-router-dom is the same package used in main.jsx
// New: Navigate sends the user to another URL
import { Routes, Route, Navigate } from "react-router-dom";
// Recycled from dynamic-routing: one file per page inside pages/
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ChecklistPage from "./pages/ChecklistPage";

export default function App() {
  return (
    <Routes>
      {/* New: "/" has no page of its own, so send it to dashboard */}
      <Route path="/" element={<Navigate to="/dashboard" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      {/* Recycled idea from the server: :id is a route parameter, like req.params */}
      <Route path="/checklists/:id" element={<ChecklistPage />} />
    </Routes>
  );
}
