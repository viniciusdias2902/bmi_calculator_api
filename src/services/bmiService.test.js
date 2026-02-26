const calculateBmiService = require("./bmiService");

describe("calculateBmiService", () => {
  const HEIGHT = 1.7;

  test("Should return Underweight", () => {
    const weight = 50;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Underweight");
  });

  test("Should return Normal weight", () => {
    const weight = 65;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Normal weight");
  });

  test("Should return Overweight", () => {
    const weight = 80;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Overweight");
  });

  test("Should return Obesity Class I", () => {
    const weight = 95;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Obesity Class I");
  });

  test("Should return Obesity Class II", () => {
    const weight = 110;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Obesity Class II");
  });

  test("Should return Obesity Class III", () => {
    const weight = 130;

    const result = calculateBmiService(weight, HEIGHT);

    expect(result).toBe("Obesity Class III");
  });
});
