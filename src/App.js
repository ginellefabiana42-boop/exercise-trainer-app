import { useState } from "react";
import RepetitionExercise from "./components/RepetitionExercise";
import DurationExercise from "./components/DurationExercise";

function App() {
  // keeps track of the current screen/exercise
  const [selectedExercise, setSelectedExercise] = useState(null);

  const exercises = [
    { name: "Push Ups", type: "repetition" },
    { name: "Running", type: "duration" },
    { name: "Plank", type: "duration" },
    { name: "Sit Ups", type: "repetition" }
  ];

  let content;

  if (selectedExercise) {
    // If an exercise is selected, show the specific component
    if (selectedExercise.type === "repetition") {
      content = (
        <div>
          <button onClick={() => setSelectedExercise(null)}>Back to Menu</button>
          <RepetitionExercise name={selectedExercise.name} />
        </div>
      );
    } else {
      content = (
        <div>
          <button onClick={() => setSelectedExercise(null)}>Back to Menu</button>
          <DurationExercise name={selectedExercise.name} />
        </div>
      );
    }
  } else {
    // Or else, show the menu!
    content = (
      <div>
        <h1>Select an Exercise</h1>
        {exercises.map((ex) => (
          <button key={ex.name} onClick={() => setSelectedExercise(ex)}>
            {ex.name}
          </button>
        ))}
      </div>
    );
  }

  return <div className="App" style={{ padding: "20px" }}>{content}</div>;
}

export default App;