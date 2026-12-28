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

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [target_muscle, setTargetMuscle] = useState("");
  const [secondary_muscle, setSecondaryMuscle] = useState("");
  const [equipment, setEquipment] = useState("");
  const [instructions, setInstructions] = useState("");
  const [external_id, setExternalId] = useState("");

  useEffect(() => {
    async function getExercises() {
      try {
        const params = new URLSearchParams({ search: search });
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

  function handleSeeMore() {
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

  const filteredList = exerciseList.filter((exercise) => {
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

  function setExerciseFields(event) {
    switch (event.target.name) {
      case "name":
        setName(event.target.value);
        break;
      case "category":
        setCategory(event.target.value);
        break;
      case "target_muscle":
        setTargetMuscle(event.target.value);
        break;
      case "secondary_muscle":
        setSecondaryMuscle(event.target.value);
        break;
      case "equipment":
        setEquipment(event.target.value);
        break;
      case "instructions":
        setInstructions(event.target.value);
        break;
      case "external_id":
        setExternalId(event.target.value);
        break;
      default:
        console.log("Error in Field Type");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    // console.log(name, category, target_muscle, secondary_muscle, equipment, instructions, external_id);

    try {
      const response = await fetch("http://localhost:3000/exercises/1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          category: category,
          target_muscle: target_muscle,
          secondary_muscles: [secondary_muscle],
          equipment: equipment,
          instructions: instructions,
          external_id: external_id,
        }),
      });
      if (!response.ok) {
        throw new Error("adding exercise failed");
      }
    } catch (err) {
      console.error(err);
    }
  }

  //set each varaible using state then prevent default on submit and instead use a fetch setting method to post to add item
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
          <button className="seeMoreBtn" onClick={handleSeeMore}>
            See More
          </button>

          <div className="addContainer">
            <form className="addExerciseForm" onSubmit={handleSubmit}>
              <label htmlFor="name">Name:</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={setExerciseFields}
                id="name"
                required
              />

              <label htmlFor="category">Category:</label>
              <input
                type="text"
                name="category"
                value={category}
                onChange={setExerciseFields}
                id="category"
                required
              />

              <label htmlFor="target_muscle">Target Muscle:</label>
              <input
                type="text"
                name="target_muscle"
                value={target_muscle}
                onChange={setExerciseFields}
                id="target_muscle"
                required
              />

              <label htmlFor="secondary_muscle">Secondary Muscles:</label>
              <input
                type="text"
                name="secondary_muscle"
                value={secondary_muscle}
                onChange={setExerciseFields}
                id="secondary_muscle"
                required
              />

              <label htmlFor="equipment">Equipment:</label>
              <input
                type="text"
                name="equipment"
                value={equipment}
                onChange={setExerciseFields}
                id="equipment"
                required
              />

              <label htmlFor="instructions">Instructions:</label>
              <textarea
                name="instructions"
                value={instructions}
                onChange={setExerciseFields}
                id="instructions"
                rows="5"
                required
              />

              <label htmlFor="external_id">External ID:</label>
              <input
                type="text"
                name="external_id"
                value={external_id}
                onChange={setExerciseFields}
                id="external_id"
                required
              />
              <input type="submit" />
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

// id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
//     name VARCHAR NOT NULL UNIQUE,
//     category VARCHAR NOT NULL,
// 	target_muscle VARCHAR NOT NULL,
// 	seconday_muscle VARCHAR NOT NULL,
// 	equipment VARCHAR NOT NULL,
// 	instructions TEXT NOT NULL,
// 	external_id VARCHAR NOT NULL

export default Exercises;
