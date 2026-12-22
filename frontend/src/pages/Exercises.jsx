import { useState, useEffect } from "react";
import ExerciseCard from "../components/ExerciseCard/ExerciseCard";

function Exercises() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [equipment, setEquipment] = useState("");

  useEffect(() => {
    async function getExercise() {
      try {
        const response = await fetch("http://localhost:3000/exercises/194");
        const exercise = await response.json();

        setName(exercise[0].name);
        setCategory(exercise[0].category);
        setEquipment(exercise[0].equipment);
      } catch (error) {
        console.error("Error fetching exercise:", error);
      }
    }

    getExercise();
  }, []);


  return (
    <>
      <ExerciseCard category={category} name={name} equipment={equipment} />
    </>
  );
}

export default Exercises;
