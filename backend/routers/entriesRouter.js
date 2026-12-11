const express = require("express"); 
const router = express.Router();
const controller = require("../controllers/entriesController.js");

router.get("/", controller.getEntries);
router.get("/:id", controller.getEntry);
router.post("/", controller.addEntry);
// router.put("/:id", controller.updateEntries);
// router.delete("/:id", controller.deletEentries);

module.exports = router;