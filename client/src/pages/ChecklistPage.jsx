// Referred to recipe-discovery CategoryPage: useParams + useFetch + Spinner / ErrorMessage
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import Spinner from "../components/Spinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { useState } from "react";
import ChecklistForm from "../components/ChecklistForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";

export default function ChecklistPage() {
  const { id } = useParams(); // the :id from the URL /checklists/:id
  const {
    data: checklist,
    loading,
    error,
    reload,
  } = useFetch(`/checklists/${id}`); //data: checklist renames data to checklist
  const { token } = useAuth();
  const [editing, setEditing] = useState(false); // New: show the form or the details

  // New: editing ? show the form : show the details (a ternary)
  return (
    <section>
      {editing ? (
        <ChecklistForm
          initial={checklist}
          onSave={handleUpdate}
          buttonText="Save changes"
        />
      ) : (
        <>
          <h1>{checklist.name}</h1>
          <p>
            {checklist.shiftType} / {checklist.area}
          </p>
          {checklist.description && <p>{checklist.description}</p>}
          <button onClick={() => setEditing(true)}>Edit</button>
        </>
      )}
    </section>
  );
}
