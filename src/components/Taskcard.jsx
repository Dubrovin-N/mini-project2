export default function Taskcard({ taskcard }) {
  return <div className="taskCard">{taskcard.title} {taskcard.status === "Done" ? '✔️' : '❌'}</div>;
}
