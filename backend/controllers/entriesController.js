const db = require("../queries/entriesQueries.js");

async function getEntries(req, res) {
    try {
        const entries = await db.getEntriesQuery();
        res.json(entries);
    } catch(err) {
        console.error(err);
        res.status(500).json( { error: "Error getting entries" })
    }
}

async function getEntry(req, res) {
    try {
        const entries = await db.getEntryQuery(req.params.id);

        if (entries.length === 0) {
            return res.status(404).json({Error: "Entry not found"});
        }

        res.status(200).json(entries);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error getting entry"})
    }
}

async function addEntry(req, res) {
    try {
        const {exercise_id, workout_date, reps, duration, notes} = req.body;
        
        if (!exercise_id || !workout_date || !reps || !duration || !notes) {
            return res.status(400).json({Error: "All fields are required"});
        }

        const entries = await db.addEntryQuery(exercise_id, workout_date, reps, duration, notes);
        res.json(entries);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error adding entry"})
    }
}

async function updateEntry(req, res) {
     try {
        const {exercise_id, workout_date, reps, duration, notes} = req.body;
        const entryId = req.params.id;
        
        if (!exercise_id || !workout_date || !reps || !duration || !notes) {
            return res.status(400).json({Error: "All fields are required"});
        }

        const entries = await db.updateEntryQuery(entryId, exercise_id, workout_date, reps, duration, notes);
        res.json(entries);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error updating entry"})
    }
}

async function deleteEntry(req, res) {
    try {
        const entryId = req.params.id;
        const entry = await db.deleteEntryQuery(entryId);
        res.json(entry);
    } catch(err) {
        console.log(err);
        res.status(500).json({ error: "Error deleting entry"})
    }
}

module.exports = {
    getEntries,
    getEntry,
    addEntry,
    updateEntry,
    deleteEntry,
};