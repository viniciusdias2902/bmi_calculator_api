const calculateBmiService = (weight, height) => {
  const imc = weight / Math.pow(height, 2);
  console.log(imc);
  if (imc < 18.5) {
    return "Underweight";
  } else if (imc < 25) {
    return "Normal weight";
  } else if (imc < 30) {
    return "Overweight";
  } else if (imc < 35) {
    return "Obesity Class I";
  } else if (imc < 40) {
    return "Obesity Class II";
  } else {
    return "Obesity Class III";
  }
};

module.exports = calculateBmiService;
