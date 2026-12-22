import { useState, useEffect } from "react";
import ExerciseCard from "../components/ExerciseCard/ExerciseCard";
import "./Exercises.css";
import Navbar from "../components/Navbar/Navbar";

function Exercises() {
  const [exerciseList, setExerciseList] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(20);

  useEffect(() => {
    async function getExercises() {
      try {
        const response = await fetch("http://localhost:3000/exercises");
        const exercise = await response.json();

        setExerciseList(exercise);
      } catch (error) {
        console.error("Error fetching exercise:", error);
      }
    }

    getExercises();
  }, []);

  function handleClick() {
    let oldDisplayLimit = displayLimit;
    setDisplayLimit(oldDisplayLimit + 20);
  }

  return (
    <>
        <Navbar />
      <div className="exerciseLayout">
        {exerciseList.slice(0, displayLimit).map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            category={exercise.category}
            name={exercise.name}
            equipment={exercise.equipment}
            target_muscle={exercise.target_muscle}
            secondary_muscles={exercise.secondary_muscles.join(" - ")}
          />
        ))}

        
      </div>
      <button className="seeMoreBtn" onClick={handleClick}>
          See More
        </button>
    </>
  );
}

export default Exercises;
