// const { router } = require("express");
// const router = Router();
// or ^^^^^
const express = require("express");
const router = express.Router();
const controller = require("../controllers/exercisesController.js");

router.get("/", controller.getExercises);
router.get("/:id", controller.getExercise);
router.post("/:created_by", controller.addExercise);
router.put("/:id", controller.updateExercise);
router.delete("/:id", controller.deleteExercise);

module.exports = router;
