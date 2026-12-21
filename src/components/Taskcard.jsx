export default function Taskcard({ taskcard, Delete }) {
  return <div className="taskCard">
    {taskcard.title} {taskcard.status === "Done" ? '✔️' : '❌'}
    <button type="button" onClick={() => Delete(taskcard.id)}>Delete</button>
    </div>;
}
