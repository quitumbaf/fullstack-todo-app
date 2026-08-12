const express = require("express");
const WelcomeController = require("../controllers/welcome.controllers");

const router = express.Router();

router.get("/", WelcomeController.welcome);

module.exports = router;