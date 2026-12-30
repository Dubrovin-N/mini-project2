import { useState } from "react";
import taskListData from "../data/kanban.json";
import TaskCard from "./TaskCard";
/**
 * Renders a list of task cards from taskListData received from JSON
 * @returns {JSX.Element} TaskCards with their ids and the tasks themselves
 */
export default function TaskList() {
  const [tasks, setTasks] = useState(taskListData);

  /**
   * function to delete a task
   * @author jordiangrill
   * @param {string} idToDelete - the card's id that we want to delete
   * @returns {void}
   */
  const toDelete = (idToDelete) =>
    setTasks((currentList) =>
      currentList.filter((task) => task.id !== idToDelete),
    );
  return (
    <div className="taskList">
      {tasks.map((task) => (
        // going through all tasks from a tasklist to create task cards with ids
        <TaskCard key={task.id} task={task} toDelete={toDelete} />
      ))}
    </div>
  );
}
