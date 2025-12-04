import Counter from "./Counter";
import Stopwatch from "./Stopwatch";
import Timer from "./Timer";
import Tabs from "./Tabs";
import "./App.css";

export default function App() {
  const tabContent = {
    Counter: <Counter />,
    Stopwatch: <Stopwatch />,
    Timer: <Timer />
  };

  return (
    <div className="mini-project-container">
      <h1 className="project-heading">Counter / Stopwatch / Timer</h1>
      <Tabs tabs={tabContent} />
    </div>
  );
}
