// Referred to recipe-discovery CategoryPage: useParams + useFetch + Spinner / ErrorMessage
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import Spinner from "../components/Spinner.jsx";
import ErrorMessage from "../components/ErrorMessage.jsx";
import { useState } from "react";
import ChecklistForm from "../components/ChecklistForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { apiFetch } from "../utils/api.js";
import TaskForm from "../components/TaskForm.jsx";

export default function ChecklistPage() {
  const { id } = useParams(); // the :id from the URL /checklists/:id
  const {
    data: checklist,
    loading,
    error,
    reload,
  } = useFetch(`/checklists/${id}`); //data: checklist renames data to checklist
  // New: a second useFetch for this checklist's tasks (the nested route)
  const { data: tasks, reload: reloadTasks } = useFetch(
    `/checklists/${id}/tasks`,
  );
  const { token } = useAuth();
  const [editing, setEditing] = useState(false); // New: show the form or the details
  const [editingTaskId, setEditingTaskId] = useState(null); // New: which task shows its form

  // New: PUT the changes, close the form, refetch this checklist
  async function handleUpdate(form) {
    await apiFetch(`/checklists/${id}`, { method: "PUT", body: form, token });
    setEditing(false);
    reload();
  }
  // Referred to Dashboard handleCreate: POST, then refetch
  // New: the nested route puts the task inside THIS checklist
  async function handleAddTask(form) {
    await apiFetch(`/checklists/${id}/tasks`, {
      method: "POST",
      body: form,
      token,
    });
    reloadTasks();
  }
  // New: send the whole task back eith new status, then refresh the tasks
  async function handleStatus(task, status) {
    await apiFetch(`/checklists/${id}/tasks/${task._id}`, {
      method: "PUT",
      body: { ...task, status },
      token,
    });
    reloadTasks();
  }
  // Referred to Dashboard handleDelete: confirm, DELETE, then refetch
  async function handleDeleteTask(taskId) {
    if (!window.confirm("Delete this task?")) return;
    await apiFetch(`/checklists/${id}/tasks/${taskId}`, {
      method: "DELETE",
      token,
    });
    reloadTasks();
  }
  // Referred to handleUpdate: PUT, close the form, refetch
  async function handleEditTask(form) {
    await apiFetch(`/checklists/${id}/tasks/${form._id}`, {
      method: "PUT",
      body: form,
      token,
    });
    setEditingTaskId(null);
    reloadTasks();
  }
  if (loading) return <Spinner message="Loading checklist..." />;
  if (error) return <ErrorMessage message={error} />;
  // New: sort tasks into groups, like { "Wait station": [task, task], "Bar": [task] }
  const byStation = {};
  for (const task of tasks ?? []) {
    const station = task.station || "No station"; // tasks without a station still show
    if (!byStation[station]) byStation[station] = []; // first task here? start an empty list
    byStation[station].push(task);
  }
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

      <h2>Add a task</h2>
      <TaskForm onSave={handleAddTask} />

      {/* New: empty state when this checklist has no tasks yet */}
      {tasks?.length === 0 && <p>No tasks yet.</p>}

      {/* New: one block per station, then that station's tasks */}
      {Object.entries(byStation).map(([station, stationTasks]) => (
        <div key={station}>
          <h2>{station}</h2>
          <ul>
            {stationTasks.map((t) => (
              <li key={t._id} className={t.status === "Done" ? "done" : ""}>
                {/* New: this task's form if it's the one being edited, else its normal row */}
                {editingTaskId === t._id ? (
                  <TaskForm
                    initial={t}
                    onSave={handleEditTask}
                    buttonText="Save task"
                  />
                ) : (
                  <>
                    {t.title}
                    <select
                      value={t.status}
                      onChange={(e) => handleStatus(t, e.target.value)}
                    >
                      <option>To Do</option>
                      <option>In Progress</option>
                      <option>Done</option>
                    </select>
                    <button onClick={() => setEditingTaskId(t._id)}>
                      Edit
                    </button>
                    <button onClick={() => handleDeleteTask(t._id)}>
                      Delete
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
