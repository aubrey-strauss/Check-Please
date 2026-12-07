// New: App is now the route map. It replaced the Vite starter page
// (dynamic-routing still has the Vite starter in its App.jsx, so this part is new)
// Routes picks ONE Route whose path matches the URL and shows its element
// Referred to dynamic-routing: react-router-dom is the same package used in main.jsx
// New: Navigate sends the user to another URL
import { Routes, Route, Navigate } from "react-router-dom";
// Referred to dynamic-routing: one file per page inside pages/
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ChecklistPage from "./pages/ChecklistPage";
// New: guard for pages that need a login
import ProtectedRoute from "./components/ProtectedRoute";
// Referred to dynamic-routing: NavBar sits above the routes
import NavBar from "./components/NavBar";

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        {/* New: "/" has no page of its own, so send it to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        {/* New: wrapped in ProtectedRoute, logged-out users go to /login */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checklists/:id"
          element={
            <ProtectedRoute>
              <ChecklistPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
