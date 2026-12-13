/**
 * we destructure props "task" into major elements and then render a card that has those major elements
 * @param {Object} props - our props (task)
 * @param {Object} props.task - a separate task
 * @returns {JSX.Element} a single TaskCard
 */
export default function TaskCard({ task }) {
  const { title, description, assignee, dueDate, priority } = task;
  return (
    <div className="taskCard">
      <h2>{title}</h2>
      <h3>{description}</h3>
      <h3>{assignee}</h3>
      <h3>{dueDate}</h3>
      <h3>{priority}</h3>
    </div>
  );
}
