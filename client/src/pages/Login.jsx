// Referred to character-counter: useState holds what the user types
// Referred to dynamic-routing NavBar: useNavigate and useAuth
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";

export default function Login() {
  // New: one object holds both inputs, matching the body Postman sent
  const [form, setForm] = useState({ email: "", password: "" });
  // Referred to recipe-discovery useFetch: loading and error state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  // Referred to character-counter TextInput: e.target.value is what was typed
  // New: [e.target.name] updates only the input that changed (email or password)
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Referred to recipe-discovery useFetch: try / catch / finally with loading and error
  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setLoading(true);
    setError(null);
    try {
      const data = await apiFetch("/users/login", {
        method: "POST",
        body: form,
      });
      login(data.token, data.user); // New: save to AuthContext and localStorage
      navigate("/dashboard");
    } catch (err) {
      setError(err.message); // shows "Incorrect email or password"
    } finally {
      setLoading(false);
    }
  }

  return (
    // Referred to character-counter TextInput: value + onChange on each input
    <form onSubmit={handleSubmit}>
      <h1>Log in</h1>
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
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        required
      />
      {/* Referred to recipe-discovery ErrorMessage: show the error if there is one */}
      {error && <p className="error">{error}</p>}
      {/* New: disable the button while waiting so it can't be clicked twice */}
      <button disabled={loading}>{loading ? "Logging in..." : "Log in"}</button>
      {/* Referred to dynamic-routing NavBar: Link changes page without reloading */}
      <p>
        No account? <Link to="/register">Sign up</Link>
      </p>
    </form>
  );
}
