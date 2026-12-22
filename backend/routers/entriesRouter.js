const express = require("express"); 
const router = express.Router();
const controller = require("../controllers/entriesController.js");

router.get("/", controller.getEntries);
router.get("/:id", controller.getEntry);
router.post("/", controller.addEntry);
router.put("/:created_by", controller.updateEntry);
router.delete("/:id", controller.deleteEntry);

module.exports = router;