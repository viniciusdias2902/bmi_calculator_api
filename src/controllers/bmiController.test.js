const calculateBmiController = require("./bmiController.js");
const calculateBmiService = require("../services/bmiService");

jest.mock("../services/bmiService.js");

describe("calculateBmiController", () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {
        weight: 70,
        height: 1.7,
      },
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  test("Should return 200 and bmi result when validation passes", () => {
    calculateBmiService.mockReturnValue("Normal weight");

    calculateBmiController(req, res);

    expect(calculateBmiService).toHaveBeenCalledWith(70, 1.7);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      bmi: "Normal weight",
    });
  });

  test("Should return 400 when validation fails", () => {
    req.body = {};

    calculateBmiController(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        message: "Validation error",
      }),
    );
  });
});
