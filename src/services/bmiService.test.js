const calculateBmiService = require("./bmiService");

describe("calculateBmiService", () => {
  const HEIGHT = 1.7; // evita número mágico

  test("Should return Underweight", () => {
    // Arrange
    const weight = 50;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Underweight");
  });

  test("Should return Normal weight", () => {
    // Arrange
    const weight = 65;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Normal weight");
  });

  test("Should return Overweight", () => {
    // Arrange
    const weight = 80;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Overweight");
  });

  test("Should return Obesity Class I", () => {
    // Arrange
    const weight = 95;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Obesity Class I");
  });

  test("Should return Obesity Class II", () => {
    // Arrange
    const weight = 110;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Obesity Class II");
  });

  test("Should return Obesity Class III", () => {
    // Arrange
    const weight = 130;

    // Act
    const result = calculateBmiService(weight, HEIGHT);

    // Assert
    expect(result).toBe("Obesity Class III");
  });
});
