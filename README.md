# BMI Calculator API

A simple REST API that calculates Body Mass Index (BMI) using Express.js. This project was created as a first Express API project with a focus on clean architecture and best practices.

## What is BMI?

BMI (Body Mass Index) is a measure that uses your height and weight to estimate if your weight is in a healthy range. It's commonly used by health professionals as a simple screening tool.

The formula is:

```
BMI = weight (kg) / height (m)²
```

## Technologies

- **Express.js** - Web framework for Node.js
- **Zod** - Schema validation library
- **JavaScript (ES6+)** - Programming language
- **Nodemon** - Development server with auto-reload

## How to Run

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
npm install
```

### Running the Server

```bash
npm run dev
```

The server will start on http://localhost:5001

## API Documentation

### Calculate BMI

Calculates BMI based on weight and height.

**Endpoint:** `GET /bmi/calculate`

**Request Body (JSON):**

```json
{
  "weight": 70,
  "height": 1.75
}
```

**Success Response (200):**

```json
{
  "bmi": "Normal weight"
}
```

**Error Response (400):**

```json
{
  "message": "Validation error",
  "errors": [
    {
      "code": "too_small",
      "minimum": 0,
      "type": "number",
      "path": ["weight"],
      "message": "Number must be greater than 0"
    }
  ]
}
```

### Parameters

| Parameter | Type   | Description         | Requirements             |
| --------- | ------ | ------------------- | ------------------------ |
| weight    | number | Weight in kilograms | Positive, max 2 decimals |
| height    | number | Height in meters    | Positive, max 2 decimals |

### BMI Categories

| BMI Range      | Category          |
| -------------- | ----------------- |
| Below 18.5     | Underweight       |
| 18.5 - 24.9    | Normal weight     |
| 25.0 - 29.9    | Overweight        |
| 30.0 - 34.9    | Obesity Class I   |
| 35.0 - 39.9    | Obesity Class II  |
| 40.0 and above | Obesity Class III |

## Project Structure

```
src/
├── server.js          # Application entry point
├── routes/
│   └── bmiRoutes.js  # API route definitions
├── controllers/
│   └── bmiController.js  # Request handling logic
├── services/
│   └── bmiService.js     # Business logic (BMI calculation)
└── schemas/
    └── bmiSchema.js      # Input validation with Zod
```

## Architecture

This project follows a layered architecture pattern:

1. **Routes** - Define API endpoints and delegate to controllers
2. **Controllers** - Handle incoming requests, validate input, and return responses
3. **Services** - Contain the business logic (pure functions)
4. **Schemas** - Define validation rules using Zod

This separation makes the code:

- Easier to test (each layer can be tested independently)
- Easier to maintain (changes in one layer don't affect others)
- More organized (clear responsibility for each file)

## Design Decisions

- **Zod for Validation**: Chosen for its expressive API. It provides clear, readable validation rules and helpful error messages.

- **Layered Architecture**: Even though this is a simple API, separating concerns into routes, controllers, services, and schemas demonstrates understanding of software architecture principles.
