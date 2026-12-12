import TaskCard from "./TaskCard";
/**
 * Renders a list of task cards from tasklist received from App.jsx
 * @param {Object} props - our props (tasklist).
 * @param {Array<Object>} props.tasklist - gets an array of tasks from JSON
 * @returns {JSX.Element} TaskCards with their ids and the tasks themselves
 */
export default function TaskList({ tasklist }) {
  return (
    <div className="taskList">
      {tasklist.map((task) => (
        // going through all tasks from a tasklist to create task cards with ids
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}
