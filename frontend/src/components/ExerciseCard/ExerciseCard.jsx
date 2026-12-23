import "./ExerciseCard.css";

function ExerciseCard({ category, name, equipment, target_muscle, secondary_muscles }) {
  return (
    <div className="cardContainer">
        <h1 className="attName">{name}</h1>
        <p className="attCategory">{category}</p>
        <p className="attEquipment">{equipment}</p>
        <p className="attTarget_Muscle">{target_muscle}</p>
        <p className="attSeconday_Muscles">{secondary_muscles}</p>
      </div>
  );
}

export default ExerciseCard;
