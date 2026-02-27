const express = require("express");
const createCalculateBmiController = require("../controllers/bmiController.js");
const calculateBmiService = require("../services/bmiService.js");
const bmiRouter = express.Router();
bmiRouter.get("/calculate", createCalculateBmiController(calculateBmiService));
module.exports = { bmiRouter };
