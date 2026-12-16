import "./App.css";
import Taskcard from "./components/Taskcard.jsx";
import kanbanData from "./data/kanban.json";
function App() {
  return (
    <>
      <h1>Hello </h1>
      {kanbanData.map((taskcard) => (
        <Taskcard key={taskcard.id} taskcard={taskcard} />
      ))}
    </>
  );
}

export default App;
