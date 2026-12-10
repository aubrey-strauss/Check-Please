// Referred to recipe-discovery CategoryPage: useFetch, Spinner / ErrorMessage, then map
import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import Spinner from "../components/Spinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import ChecklistForm from "../components/ChecklistForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";

// New: the three areas, in the order their columns show
const AREAS = ["Server", "Bar", "Host"];

export default function Dashboard() {
  // GET /api/checklists returns only MY checklists (owner filter on the server)
  const { data, loading, error, reload } = useFetch("/checklists");
  const { token } = useAuth(); // Referred to Login.jsx: same hook

  // New: POST the form to the API, then refetch the list
  async function handleCreate(form) {
    await apiFetch("/checklists", { method: "POST", body: form, token });
    reload();
  }
  // New: ask first, DELETE on the API, then refetch the list
  async function handleDelete(id) {
    if (!window.confirm("Delete this checklist?")) return;
    await apiFetch(`/checklists/${id}`, { method: "DELETE", token });
    reload();
  }
  if (loading) return <Spinner message="Loading checklists..." />;
  if (error) return <ErrorMessage message={error} />;
  const checklists = data ?? []; // Referred to recipe-discovery: ?? means "or empty list"

  return (
    <section>
      <h1>My checklists</h1>
      {/* New: same form component, this page hands it the create function */}
      <ChecklistForm onSave={handleCreate} />
      {/* New: empty state when there are no checklists yet */}
      {checklists.length === 0 && (
        <p>No checklists yet. Create your first one!</p>
      )}
      {/* New: one column per area (Server, Bar, Host), each with its own color */}
      <div className="board">
        {AREAS.map((area) => {
          const areaChecklists = checklists.filter((c) => c.area === area);
          return (
            <div key={area} className={`column ${area.toLowerCase()}`}>
              <h2>{area}</h2>
              {areaChecklists.length === 0 && <p className="empty">None yet</p>}
              <ul>
                {areaChecklists.map((c) => (
                  // key helps React track each item in a list
                  <li key={c._id}>
                    {/* backticks make a template literal: /checklists/ plus this checklist's id */}
                    <Link to={`/checklists/${c._id}`}>{c.name}</Link>
                    <span className="shift">{c.shiftType}</span>
                    <button onClick={() => handleDelete(c._id)}>Delete</button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
