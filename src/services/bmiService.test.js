const calculateBmiService = require("./bmiService");

test("Should return Underweight", () => {
  const resultado = calculateBmiService(50, 1.7);
  expect(resultado).toBe("Underweight");
});

test("Should return Normal weight", () => {
  const resultado = calculateBmiService(65, 1.7);
  expect(resultado).toBe("Normal weight");
});

test("Should return Overweight", () => {
  const resultado = calculateBmiService(80, 1.7);
  expect(resultado).toBe("Overweight");
});

test("Should return Obesity Class I", () => {
  const resultado = calculateBmiService(95, 1.7);
  expect(resultado).toBe("Obesity Class I");
});

test("Should return Obesity Class II", () => {
  const resultado = calculateBmiService(110, 1.7);
  expect(resultado).toBe("Obesity Class II");
});

test("Should return Obesity Class III", () => {
  const resultado = calculateBmiService(130, 1.7);
  expect(resultado).toBe("Obesity Class III");
});
