import express from "express";
import { bmiRouter } from "./routes/bmiRoutes.js";

const app = express();
const PORT = 5001;

app.use(express.json());

app.use("/bmi", bmiRouter);

app.listen(PORT, () => {
  console.log("Server Started");
});
