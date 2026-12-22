import "./ExerciseCard.css";

function ExerciseCard({ category, name, equipment, target_muscle, secondary_muscles }) {
  return (
    <div className="cardContainer">
      <div className="cardTop">
        {/* <img src={image} className="attImage" /> */}
        <p className="attCategory">{category}</p>
      </div>
      <div className="cardBottom">
        <h1 className="attName">{name}</h1>
        <p className="attEquipment">{equipment}</p>
        <p className="attTarget_Muscle"> - {target_muscle}</p>
        <p className="attSeconday_Muscles">{secondary_muscles}</p>
      </div>
    </div>
  );
}

export default ExerciseCard;
