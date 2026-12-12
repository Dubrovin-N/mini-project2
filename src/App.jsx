import "./App.css";
import TaskList from "./components/TaskList";
import kanbanData from "./data/kanban.json";
function App() {
  return (
    <>
      <h1>Hello </h1>
      <TaskList tasklist={kanbanData} />
    </>
  );
}

export default App;
