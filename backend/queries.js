const pool = require("./pool.js");
//Need for exercise table: get all, get one, add new, update, delete
async function getExercisesQuery() {
    const result = await pool.query('SELECT * FROM exercises ORDER BY id');
    return result.rows;
}

async function getExerciseQuery(exercise_id) {
        const { rows } = await pool.query('SELECT * FROM exercises WHERE id=$1', [exercise_id]);
        return rows;
};

async function addExerciseQuery(exercise_name, exercise_type) {
    const {rows} = await pool.query('INSERT INTO exercises (name, type) VALUES ($1, $2) RETURNING *', [exercise_name, exercise_type]);
    return rows;
}

async function updateExerciseQuery(exercise_id, exercise_name, exercise_type) {
    const {rows} = await pool.query('UPDATE exercises SET name=$2, type=$3 WHERE id=$1 RETURNING *', [exercise_id, exercise_name, exercise_type]);
    return rows;
}

async function deleteExerciseQuery(exercise_id) {
    const {rows} = await pool.query('DELETE FROM exercises WHERE id=$1 RETURNING *', [exercise_id]);
    return rows;
}

async function getEntriesQuery() {
    const { rows } = await pool.query('SELECT * FROM entries');
    return rows;
}

module.exports = {
    getExercisesQuery,
    getExerciseQuery,
    addExerciseQuery,
    updateExerciseQuery,
    deleteExerciseQuery,
    getEntriesQuery,
};
