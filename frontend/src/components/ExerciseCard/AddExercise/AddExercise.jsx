// import { useState } from "react"; 

function AddExercise({ handleSubmit, setExerciseFields, name, category, target_muscle, secondary_muscle, equipment, instructions, external_id}) {
    
    
    return (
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
    )
}

export default AddExercise;

