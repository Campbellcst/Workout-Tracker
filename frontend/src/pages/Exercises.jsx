import { useState, useEffect } from "react";
import ExerciseCard from "../components/ExerciseCard/ExerciseCard";
import "./Exercises.css";
import Navbar from "../components/Navbar/Navbar";

function Exercises() {
  const [exerciseList, setExerciseList] = useState([]);
  const [displayLimit, setDisplayLimit] = useState(20);
  const [equipmentFilters, setEquipmentFilters] = useState([]);
  const [categoryFilters, setCategoryFilters] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function getExercises() {
      try {
        const params = new URLSearchParams({ search: search });
        console.log(params);
        const response = await fetch(
          `http://localhost:3000/exercises?${params}`,
        );

        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }
        const exercise = await response.json();
        setExerciseList(exercise);
      } catch (err) {
        console.error("Error fetching exercise:", err);
      }
    }

    getExercises();
  }, [search]);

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
  }

  function handleCategoryFilter(event) {
    let updated;
    if (categoryFilters.includes(event.target.value)) {
      updated = categoryFilters.filter((item) => item !== event.target.value);
    } else {
      updated = [...categoryFilters, event.target.value];
    }
    setCategoryFilters(updated);
  }

  let filteredList = exerciseList.filter((exercise) => {
    const matchesEquipment =
      equipmentFilters.length === 0 ||
      equipmentFilters.includes(exercise.equipment);

    const matchesCategory =
      categoryFilters.length === 0 ||
      categoryFilters.includes(exercise.category);

    return matchesEquipment && matchesCategory;
  });

  function handleSearch(event) {
    const query = event.target.value;
    setSearch(query);
  }

  return (
    <>
      <Navbar />

      <div className="exercisePgContainer">
        <div className="filterSection">
          <h1>Filters</h1>
          <input type="button" value="Add Exercise" />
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
            {categoryList.map((category) => (
              <label key={category}>
                <input
                  type="checkbox"
                  category
                  name="category"
                  value={category}
                  onChange={handleCategoryFilter}
                />
                {category}
              </label>
            ))}
          </div>
        </div>

        <div className="cardsSection">
          <div className="exerciseSearch">
            <label htmlFor="exercise-search">Search Exercises:</label>
            <input
              type="text"
              id="exercise-search"
              name="search"
              value={search}
              onChange={handleSearch}
              placeholder="e.g., Bench Press"
            />
          </div>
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
