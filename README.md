# BMI Calculator API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey)](https://expressjs.com/)
[![Jest](https://img.shields.io/badge/Jest-30.x-red)](https://jestjs.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)](https://www.javascript.com/)

A REST API that calculates Body Mass Index (BMI) based on weight and height. Built as my first Express.js project with a strong focus on clean code, separation of concerns, and industry best practices.

---

## About This Project

This project represents my first steps in backend development with Express.js. As a computer science student, I chose to build a simple but architecturally solid API to demonstrate understanding of fundamental concepts that scale to larger applications:

- **Layered Architecture** - Clear separation between routes, controllers, services, and validation
- **Test-Driven Development** - Unit tests with Jest to ensure reliability
- **Input Validation** - Robust validation using Zod to handle edge cases properly
- **Error Handling** - Consistent error responses following API best practices

The goal wasn't just to make it work, but to understand *why* good architecture matters - even for simple projects.

---

## Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js 5
- **Validation:** Zod 4
- **Testing:** Jest 30
- **Development:** Nodemon

---

## Quick Start

### Prerequisites

- Node.js 18 or higher installed

### Installation

```bash
npm install
```

### Running the Server

```bash
npm run dev
```

The server will start on `http://localhost:5001`

### Running Tests

```bash
npm test
```

---

## API Reference

### Calculate BMI

Calculates BMI category based on weight (kg) and height (m).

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

| Parameter | Type   | Description           | Requirements                    |
|-----------|--------|-----------------------|----------------------------------|
| weight    | number | Weight in kilograms   | Positive, max 2 decimal places  |
| height    | number | Height in meters      | Positive, max 2 decimal places  |

---

## BMI Categories

| BMI Range      | Category          |
|----------------|-------------------|
| Below 18.5     | Underweight       |
| 18.5 - 24.9    | Normal weight     |
| 25.0 - 29.9    | Overweight        |
| 30.0 - 34.9    | Obesity Class I  |
| 35.0 - 39.9    | Obesity Class II  |
| 40.0 and above | Obesity Class III |

---

## Architecture

This project follows a **layered architecture pattern** commonly used in Node.js applications. Each layer has a single, well-defined responsibility:

```
src/
├── server.js           # Application entry point, Express setup
├── routes/             # Route definitions - maps URLs to controllers
├── controllers/        # Request/response handling - the "glue" layer
├── services/          # Business logic - pure functions, easily testable
└── schemas/           # Input validation - Zod schemas
```

### Why This Architecture?

1. **Testability** - Each layer can be tested independently. Services contain pure functions with no side effects, making them ideal for unit testing.

2. **Maintainability** - Changes in one layer don't ripple through the entire codebase. Want to change the validation library? Only the schema layer needs updating.

3. **Readability** - New developers can quickly understand where to look for specific functionality.

4. **Scalability** - This pattern scales well. As the application grows, you can add more layers (e.g., repositories, middleware) without restructuring.

---

## Testing

This project includes unit tests using **Jest**. The service layer is fully tested, covering all BMI categories:

- Underweight
- Normal weight
- Overweight
- Obesity Class I, II, and III

Run tests with:

```bash
npm test           # Run tests once
npm run test:watch # Run tests in watch mode
npm run test:coverage # View coverage report
```

---

## Learning Outcomes

Through this project, I learned:

- How to structure a Node.js/Express application
- The importance of input validation
- How to write meaningful unit tests
- RESTful API design principles
- Error handling best practices
- Working with external libraries (Express, Zod, Jest)

---

## License

ISC License

---

## Read This In Portuguese

[Leia este README em Portugues](./README-PTBR.md)
