const pool = require("../pool.js");

//id, exercise_id, workout_date, reps, duration, notes
async function getEntriesQuery() {
    const result = await pool.query('SELECT * FROM entries ORDER BY id');
    return result.rows;
}

async function getEntryQuery(entry_id) {
    const { rows } = await pool.query('SELECT * FROM entries WHERE id=$1', [entry_id]);
    return rows;
};

async function addEntryQuery(exercise_id, workout_date, reps, duration, notes) {
    const {rows} = await pool.query('INSERT INTO entries (exercise_id, workout_date, reps, duration, notes) VALUES ($1, $2, $3, $4, $5) RETURNING *', [exercise_id, workout_date, reps, duration, notes]);
    return rows;
}

async function updateEntryQuery(entry_id, exercise_id, workout_date, reps, duration, notes) {
    const {rows} = await pool.query('UPDATE entries SET exercise_id=$2, workout_date=$3, reps=$4, duration=$5, notes=$6 WHERE id=$1 RETURNING *', [entry_id, exercise_id, workout_date, reps, duration, notes]);
    return rows;
}

async function deleteEntryQuery(entry_id) {
    const {rows} = await pool.query('DELETE FROM entries WHERE id=$1 RETURNING *', [entry_id]);
    return rows;
}


module.exports = {
    getEntriesQuery,
    getEntryQuery,
    addEntryQuery,
    updateEntryQuery,
    deleteEntryQuery,
};