const { z } = require("zod");

const twoDecimalPlaces = (val) => Math.round(val * 100) / 100 === val;
const decimalMessage = {
  message: "It must have a maximum of two decimal places",
};

const bmiSchema = z.object({
  weight: z.number().positive().refine(twoDecimalPlaces, decimalMessage),
  height: z.number().positive().refine(twoDecimalPlaces, decimalMessage),
});

module.exports = { bmiSchema };
