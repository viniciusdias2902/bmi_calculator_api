const { bmiSchema } = require("../schemas/bmiSchema.js");
const createCalculateBmiController = (service) => {
  return (req, res) => {
    const bmiObject = bmiSchema.safeParse(req.body);
    console.log(bmiObject);
    if (!bmiObject.success) {
      return res
        .status(400)
        .json({ message: "Validation error", errors: bmiObject.error.issues });
    }
    console.log(bmiObject);
    const { height, weight } = bmiObject.data;
    return res.status(200).json({ bmi: service(weight, height) });
  };
};

module.exports = createCalculateBmiController;
