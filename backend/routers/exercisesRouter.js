// const { router } = require("express");
// const router = Router();
// or ^^^^^
const express = require("express");
const router = express.Router();
const controller = require("../controllers/exercisesController.js");

function requireAuth(req, res, next) {
    console.log("Session ID:", req.sessionID);
    console.log("Session data:", req.session);
    console.log("User ID:", req.session.userId);
    
    if (!req.session.userId) {
        console.error("You must be logged in")
        return res.status(401).json({
            message: "You must be logged in"
        });
    }

    next();
}

router.get("/", controller.getExercises);
router.get("/:id", controller.getExercise);
router.post("/:created_by", requireAuth, controller.addExercise);
// router.put("/:id", controller.updateExercise);
// router.delete("/:id", controller.deleteExercise);

module.exports = router;
