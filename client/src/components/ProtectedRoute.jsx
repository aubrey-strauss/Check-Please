// Referred to dynamic-routing: same file name and folder (that lab's copy was left empty)
// New: only show a page if the user is logged in
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function ProtectedRoute({ children }) {
  const { token } = useAuth();
  // No token means not logged in, so send them to the login page
  if (!token) return <Navigate to="/login" />;
  // Logged in: show the page that was wrapped inside
  return children;
}
