// Referred to recipe-discovery CategoryPage: useParams + useFetch + Spinner / ErrorMessage
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import Spinner from "../components/Spinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";

export default function ChecklistPage() {
  const { id } = useParams(); // the :id from the URL /checklists/:id
  const { data: checklist, loading, error } = useFetch(`/checklists/${id}`); //data: checklist renames data to checklist
  if (loading) return <Spinner message="Loading checklist..." />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>{checklist.name}</h1>
      <p>
        {checklist.shiftType} / {checklist.area}
      </p>
      {checklist.description && <p>{checklist.description}</p>}
    </section>
  );
}
