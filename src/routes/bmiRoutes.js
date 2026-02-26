const express = require("express");
const { calculateBmiController } = require("../controllers/bmiController.js");
const bmiRouter = express.Router();
bmiRouter.get("/calculate", calculateBmiController);
module.exports = { bmiRouter };
