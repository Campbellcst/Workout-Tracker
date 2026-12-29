const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController.js");

router.post("/register", controller.addUser);

module.exports = router;