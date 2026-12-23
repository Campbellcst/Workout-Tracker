import { useState, useEffect } from "react";
import ExerciseCard from "../components/ExerciseCard/ExerciseCard";
import "./Exercises.css";
import Navbar from "../components/Navbar/Navbar";

function Exercises() {
  const [exerciseList, setExerciseList] = useState([]);
  //   const [filteredExerciseList, setFilteredExerciseList] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(20);
  const [equipmentFilters, setEquipmentFilters] = useState([]);
  const [categoryFilters, setCategoryFilters] = useState([]);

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

  const equipmentList = [
    ...new Set(exerciseList.map((exercise) => exercise.equipment)),
  ];

  const categoryList = [
    ...new Set(exerciseList.map((exercise) => exercise.category)),
  ];

  function handleClick() {
    let oldDisplayLimit = displayLimit;
    setDisplayLimit(oldDisplayLimit + 20);
  }

  function handleEquipmentFilter(event) {
    let updated;
    if (equipmentFilters.includes(event.target.value)) {
      updated = equipmentFilters.filter((item) => item !== event.target.value);
    } else {
      updated = [...equipmentFilters, event.target.value];
    }
    setEquipmentFilters(updated);
    // console.log("equipment filters: " + updated);
  }

  function handleCategoryFilter(event) {
    let updated;
    if (categoryFilters.includes(event.target.value)) {
      updated = categoryFilters.filter((item) => item !== event.target.value);
    } else {
      updated = [...categoryFilters, event.target.value];
    }
    setCategoryFilters(updated);
    // console.log("category filters: " + updated);
  }

  //check that each object that is being copied over contains the category and equipment
  // that is listed in the categoryfilters and equipment filters array

  const filteredList = exerciseList.filter((exercise) => {
  const matchesEquipment =
    equipmentFilters.length === 0 ||
    equipmentFilters.includes(exercise.equipment);

  const matchesCategory =
    categoryFilters.length === 0 ||
    categoryFilters.includes(exercise.category);

  return matchesEquipment && matchesCategory;
});

  return (
    <>
      <Navbar />

      <div className="exercisePgContainer">
        <div className="filters">
          <h1>Filters</h1>
          <div className="equipmentFilter">
            <h2>Equipment</h2>
            {equipmentList.map((equipment) => (
              <label key={equipment}>
                <input
                  type="checkbox"
                  name="equipment"
                  value={equipment}
                  onChange={handleEquipmentFilter}
                />
                {equipment}
              </label>
            ))}
          </div>
          <div className="categoryFilter">
            <h2>Category</h2>
            {categoryList.map((equipment) => (
              <label key={equipment}>
                <input
                  type="checkbox"
                  name="equipment"
                  value={equipment}
                  onChange={handleCategoryFilter}
                />
                {equipment}
              </label>
            ))}
          </div>
        </div>

        <div className="cardsLayout">
          {filteredList.slice(0, displayLimit).map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              category={exercise.category}
              name={exercise.name}
              equipment={exercise.equipment}
              target_muscle={exercise.target_muscle}
              secondary_muscles={exercise.secondary_muscles.join(" - ")}
            />
          ))}

          <button className="seeMoreBtn" onClick={handleClick}>
            See More
          </button>
        </div>
      </div>
    </>
  );
}

export default Exercises;
