const express = require("express");
const router = express.Router();
const controller = require("../controllers/userController.js");

function requireAuth(req, res, next) {
    if (!req.session.userId) {
        console.log("you must be logged in")
        return res.status(401).json({
            message: "You must be logged in"
        });
    }

    next();
}

router.get("/", controller.getUsers);
router.post("/register", controller.addUser);
router.post("/", controller.login);
router.post("/logout", controller.logout);

module.exports = router;