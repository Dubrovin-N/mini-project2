/**
 * we destructure props "task" into major elements and then render a card that has those major elements
 * @param {Object} props - our props (task)
 * @param {Object} props.task - a separate task
 * @returns {JSX.Element} a single TaskCard
 */
export default function TaskCard({ task, toDelete }) {
  const { title, description, assignee, dueDate, priority, status } = task;
  return (
    <div className="taskCard">
      <h2>{title}</h2>
      <h3>{description}</h3>
      <h3>{assignee}</h3>
      <h3>{dueDate}</h3>
      <h3>{priority}</h3>
      <h3>{status === "Done" ? "✔️" : "❌"}</h3>
      <button type="button" onClick={() => toDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}
