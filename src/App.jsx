import "./App.css";
import Taskcard from "./components/Taskcard.jsx";
import kanbanData from "./data/kanban.json";
function App() {
  return (
    <>
      <h1>Hello </h1>
      <Taskcard taskcard={kanbanData[0]} />
    </>
  );
}

export default App;
