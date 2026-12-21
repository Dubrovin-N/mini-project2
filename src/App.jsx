import "./App.css";
import Taskcard from "./components/Taskcard.jsx";
import kanbanData from "./data/kanban.json";
import { useState } from "react";

function App() {

const [taskList, setTaskList] = useState(kanbanData);

function deleteTask(idToDelete) {
  setTaskList((currentList) =>
    currentList.filter((taskcard) => taskcard.id !== idToDelete)
  );
}

  return (
    <>
      <h1>Hello </h1>
      {taskList.map((taskcard) => (
        <Taskcard
          key={taskcard.id}
          taskcard={taskcard}
          Delete={deleteTask}
        />
      ))}
    </>
  );
}

export default App;
