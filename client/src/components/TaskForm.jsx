// Referred to ChecklistForm.jsx: same state object, handleChange, handleSubmit
import { useState } from "react";

const blank = { title: "", description: "", station: "" }; // New: task fields

export default function TaskForm({ initial, onSave, buttonText = "Add task" }) {
  const [form, setForm] = useState(initial || blank);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      await onSave(form);
      if (!initial) setForm(blank);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <label>
        Task
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Station
        <input
          name="station"
          value={form.station}
          onChange={handleChange}
          placeholder="Wait station"
        />
      </label>
      <button type="submit">{buttonText}</button>
    </form>
  );
}
