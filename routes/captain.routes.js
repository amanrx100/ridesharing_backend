const express = require("express");
const { body } = require("express-validator");
const router = express.Router();
const captainController = require("../controller/captain.controller");

router.post(
  "/register",
  [body("email").isEmail().withMessage("Invalid Email")],
  captainController.registerCaptain
);

module.exports = router;
