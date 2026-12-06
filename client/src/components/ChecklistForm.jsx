// Referred to Login.jsx
import { useState } from "react";

// New: starting values for a blank checklist (they match the enums)
const blank = { name: "", description: "", shiftType: "Open", area: "Server" };

// New: initial = values to edit (or nothing for a new one)
export default function ChecklistForm({
  initial,
  onSave,
  buttonText = "Add checklist",
}) {
  const [form, setForm] = useState(initial || blank);
  const [error, setError] = useState(null);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    console.log("checklist form:", form); //TEMP
    try {
      await onSave(form); //New: parent page decides what saving means
      if (!initial) setForm(blank); //New: clear form after adding new one
    } catch (err) {
      setError(err.message);
    }
  }
  // Referred to Login.jsx: controlled inputs (value + onChange)
  return (
    <form onSubmit={handleSubmit}>
      {error && <p className="error">{error}</p>}
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>
      <label>
        Description
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </label>
      {/* New: dropdowns limited to the enum values in the Checklist model */}
      <label>
        Shift
        <select name="shiftType" value={form.shiftType} onChange={handleChange}>
          <option>Open</option>
          <option>Mid</option>
          <option>Close</option>
        </select>
      </label>
      <label>
        Area
        <select name="area" value={form.area} onChange={handleChange}>
          <option>Server</option>
          <option>Bar</option>
          <option>Host</option>
        </select>
      </label>
      <button type="submit">{buttonText}</button>
    </form>
  );
}
