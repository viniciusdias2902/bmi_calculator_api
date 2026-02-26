const express = require("express");
const { bmiRouter } = require("./routes/bmiRoutes.js");

const app = express();
const PORT = 5001;

app.use(express.json());

app.use("/bmi", bmiRouter);

app.listen(PORT, () => {
  console.log("Server Started");
});
