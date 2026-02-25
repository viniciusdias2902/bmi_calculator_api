import express from "express";
import { calculateBmiController } from "../controllers/bmiController.js";
const bmiRouter = express.Router();
bmiRouter.get("/calculate", calculateBmiController);
export { bmiRouter };
