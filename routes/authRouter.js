let authController = require("./../controllers/authController.js");
let express = require("express");

const router = express.Router();

router.post("/login", authController.login);
router.post("/register", authController.register);

module.exports = router;
