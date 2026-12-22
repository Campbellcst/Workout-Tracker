import "./ExerciseCard.css";

function ExerciseCard({ category, name, equipment }) {
  return (
    <div className="cardContainer">
      <div className="cardTop">
        {/* <img src={image} className="attImage" /> */}
        <p className="attCategory">{category}</p>
      </div>
      <div className="cardBottom">
        <h1 className="attName">{name}</h1>
        <p className="attEquipment">{equipment}</p>
      </div>
    </div>
  );
}

export default ExerciseCard;
