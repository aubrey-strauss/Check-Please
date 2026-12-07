// Referred to dynamic-routing NavBar.jsx: Link, useNavigate, useAuth, handleLogout
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function NavBar() {
  const { token, user, logout } = useAuth(); // New: token + user, not isAuthenticated
  const navigate = useNavigate();

  // Referred to dynamic-routing: log out, then go to the login page
  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav>
      <Link to="/dashboard">Check, Please!</Link>
      {token ? (
        <>
          <span>Signed in as {user?.username}</span>
          <button onClick={handleLogout}>Log out</button>
        </>
      ) : (
        <Link to="/login">Log in</Link>
      )}
    </nav>
  );
}
