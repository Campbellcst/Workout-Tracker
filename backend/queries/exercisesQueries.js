const pool = require("../pool.js");

// CREATE TABLE exercises (
// 	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
//     name VARCHAR NOT NULL UNIQUE,
//     category VARCHAR NOT NULL,
// 	target_muscle VARCHAR NOT NULL,
// 	seconday_muscle VARCHAR NOT NULL,
// 	equipment VARCHAR NOT NULL,
// 	instructions TEXT NOT NULL,
// 	external_id VARCHAR NOT NULL
// )

async function getExercisesQuery(search, userId) {
  const result = await pool.query(`SELECT * FROM exercises WHERE name ILIKE $1 AND (created_by = $2 OR created_by IS NULL) ORDER BY created_by`, [`%${search}%`, userId]);
  return result.rows;
}

async function getExerciseQuery(exercise_id) {
  const { rows } = await pool.query("SELECT * FROM exercises WHERE id=$1", [
    exercise_id,
  ]);
  return rows;
}

async function searchExercises(search) {
  const result = await pool.query(`SELECT * FROM exercises WHERE name ILIKE $1`, [`%${search}%`]
);
}

async function addExerciseQuery(name, category, target_muscle, secondary_muscles, equipment, instructions, created_by) {
  const { rows } = await pool.query(
        `INSERT INTO exercises (name, category, target_muscle, secondary_muscles, equipment, instructions, created_by)
        VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
        [name, category, target_muscle, secondary_muscles, equipment, instructions, created_by]
  );
  return rows;
}

async function updateExerciseQuery(exercise_id, exercise_name, exercise_type) {
  const { rows } = await pool.query(
    "UPDATE exercises SET name=$2, type=$3 WHERE id=$1 RETURNING *",
    [exercise_id, exercise_name, exercise_type],
  );
  return rows;
}

async function deleteExerciseQuery(exercise_id) {
  const { rows } = await pool.query(
    "DELETE FROM exercises WHERE id=$1 RETURNING *",
    [exercise_id],
  );
  return rows;
}

module.exports = {
  getExercisesQuery,
  getExerciseQuery,
  addExerciseQuery,
  updateExerciseQuery,
  deleteExerciseQuery,
};
