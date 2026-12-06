// Referred to Login.jsx: same form, plus username, posts to /users/register
// Referred to character-counter: useState holds what the user types
// Referred to dynamic-routing NavBar: useNavigate and useAuth
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";

export default function Register() {
  // New: one object holds all three inputs, matching the register body in Postman
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  // Referred to recipe-discovery useFetch: loading and error state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Referred to Login.jsx: [e.target.name] updates only the input that changed
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Referred to Login.jsx: same try / catch / finally, different URL
  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch("/users/register", {
        method: "POST",
        body: form,
      });
      // Register sends back the same token and user as login, so log them in right away
      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message); // e.g. duplicate email, or password too short
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Register</h1>
      {/* New: username field, the server requires it */}
      <input
        name="username"
        type="text"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />
      <input
        name="password"
        type="password"
        placeholder="Password (8+ characters)"
        value={form.password}
        onChange={handleChange}
        required
      />
      {error && <p className="error">{error}</p>}
      <button disabled={loading}>
        {loading ? "Creating account..." : "Register"}
      </button>
      <p>
        Have an account? <Link to="/login">Log in</Link>
      </p>
    </form>
  );
}
