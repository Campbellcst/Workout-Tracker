const db = require("../queries/exercisesQueries.js");


async function getExercises(req, res) {
    try {
        const { search } = req.query;
        const exercises = await db.getExercisesQuery(search);
        res.json(exercises);
    } catch(err) {
        console.error(err);
        res.status(500).json( { error: "Error getting exercises" })
    }
}

async function getExercise(req, res) {
    try {
        const exercise = await db.getExerciseQuery(req.params.id);

        if (exercise.length === 0) {
            return res.status(404).json({Error: "Exercise not found"});
        }

        res.status(200).json(exercise);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error getting exercise"})
    }
}

async function addExercise(req, res) {
    try {
        const {name, category, target_muscle, secondary_muscles, equipment, instructions, external_id} = req.body;
        const created_by = req.params.created_by;
        if (!name) {
            res.status(400).json({Error: "All fields are required"});
        }
        const exercise = await db.addExerciseQuery(name, category, target_muscle, secondary_muscles, equipment, instructions, external_id, created_by);
        res.json(exercise);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error adding exercise"})
    }
}

async function updateExercise(req, res) {
    try {
        const {name, type} = req.body;
        const id = req.params.id;
        const exercise = await db.updateExerciseQuery(id, name, type);
        res.json(exercise);   
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error updating exercise"})
    }
}

async function deleteExercise(req, res) {
    try {
        const id = req.params.id;
        const exercise = await db.deleteExerciseQuery(id);
        res.json(exercise);   
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error deleting exercise"})
    }
}

module.exports = {
    getExercises,
    getExercise,
    addExercise,
    updateExercise,
    deleteExercise,
};

