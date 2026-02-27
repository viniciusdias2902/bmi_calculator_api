# BMI Calculator API

[![Node.js](https://img.shields.io/badge/Node.js-18.x-green)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-5.x-lightgrey)](https://expressjs.com/)
[![Jest](https://img.shields.io/badge/Jest-30.x-red)](https://jestjs.io/)
[![Zod](https://img.shields.io/badge/Zod-4.x-blue)](https://zod.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)](https://www.javascript.com/)

> A REST API for calculating Body Mass Index -- intentionally over-engineered to study software architecture, design patterns, and professional development practices.

**[Leia em Portugues](./README-PTBR.md)**

---

## Why This Project Exists

This was my first project with Express.js, and I made a deliberate choice: instead of building something complex with messy code, I chose to build something simple with professional-grade architecture.

The idea is straightforward -- **it's easier to learn hard concepts when the domain is simple**. A BMI calculator has almost no business complexity, which means all my attention went into what actually matters in the long run: code organization, testability, design patterns, and separation of concerns.

The result is a project that is intentionally over-engineered for its size, but every architectural decision here maps directly to patterns used in large-scale production systems.

---

## Design Patterns & Architecture

### Layered Architecture

The codebase is organized into four distinct layers, each with a single well-defined responsibility. This is the same architectural style used in enterprise applications -- the difference is scale, not structure.

```
src/
├── server.js              # Entry point -- Express setup and server bootstrap
├── routes/                # Route layer -- maps URLs to controllers
│   └── bmiRoutes.js
├── controllers/           # Controller layer -- handles HTTP request/response
│   └── bmiController.js
├── services/              # Service layer -- pure business logic
│   └── bmiService.js
└── schemas/               # Validation layer -- input validation with Zod
    └── bmiSchema.js
```

**How a request flows through the system:**

```
Client Request
      |
      v
  [Routes]  ──>  Decides which controller handles this URL
      |
      v
[Controller]  ──>  Validates input, calls service, formats HTTP response
      |
      v
  [Service]  ──>  Pure business logic -- calculates BMI, returns category
      |
      v
  [Schema]  ──>  (Used by controller) Validates that input is well-formed
```

Each layer only knows about the layer directly below it. The service has no idea it's being called from an HTTP endpoint -- it's just a function that receives numbers and returns a string. This makes it trivially testable and reusable.

### Factory Pattern & Dependency Injection

The controller is not exported as a plain function. Instead, it uses a **factory pattern** -- a function that *creates* the controller and receives its dependencies as parameters:

```js
// The factory accepts a service function as a dependency
const createCalculateBmiController = (service) => {
  return (req, res) => {
    // uses 'service' internally
  };
};
```

```js
// At the route level, the concrete service is injected
bmiRouter.get("/calculate", createCalculateBmiController(calculateBmiService));
```

**Why this matters:**
- The controller doesn't import the service directly -- it receives it. This is **Dependency Injection**.
- During tests, I can pass a mock function instead of the real service, isolating what's being tested.
- This is the same principle that frameworks like Spring (Java) and NestJS (TypeScript) use at a much larger scale.

### Separation of Concerns

Each file has one reason to change:

| Layer | Responsibility | Changes when... |
|-------|---------------|-----------------|
| **Schema** | Input validation rules | Validation requirements change |
| **Service** | BMI calculation logic | Business rules change (e.g., new BMI categories) |
| **Controller** | HTTP orchestration | API response format changes |
| **Route** | URL mapping | Endpoint paths change |

This is the **Single Responsibility Principle** applied at the module level.

### Conventional Commits

The entire Git history follows the [Conventional Commits](https://www.conventionalcommits.org/) standard, using prefixes like `feat:`, `refactor:`, `test:`, and `docs:` to make the project's evolution readable and traceable.

---

## Tech Stack

| Technology | Version | Role |
|------------|---------|------|
| **Node.js** | 18+ | JavaScript runtime |
| **Express.js** | 5 | HTTP framework |
| **Zod** | 4 | Schema validation |
| **Jest** | 30 | Unit testing |
| **Nodemon** | 3 | Development auto-reload |

---

## Quick Start

**Prerequisites:** Node.js 18+

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5001)
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

---

## API Reference

### Calculate BMI

**Endpoint:** `GET /bmi/calculate`

**Request Body:**

```json
{
  "weight": 70,
  "height": 1.75
}
```

| Parameter | Type | Description | Constraints |
|-----------|------|-------------|-------------|
| `weight` | number | Weight in kilograms | Positive, max 2 decimal places |
| `height` | number | Height in meters | Positive, max 2 decimal places |

**Success Response (200):**

```json
{
  "bmi": "Normal weight"
}
```

**Validation Error (400):**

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

### BMI Categories (WHO Classification)

| BMI Range | Category |
|-----------|----------|
| Below 18.5 | Underweight |
| 18.5 -- 24.9 | Normal weight |
| 25.0 -- 29.9 | Overweight |
| 30.0 -- 34.9 | Obesity Class I |
| 35.0 -- 39.9 | Obesity Class II |
| 40.0 and above | Obesity Class III |

---

## Testing

Tests are co-located with source files and follow the **AAA pattern** (Arrange, Act, Assert):

- **Service tests** -- 6 test cases covering all BMI categories with pure unit tests (no mocking needed, since the service is a pure function).
- **Controller tests** -- 2 test cases using mocked dependencies to test HTTP behavior in isolation.

```bash
npm test              # Run once
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

---

## What I Learned Building This

This project was a hands-on exercise in understanding that **architecture is not about the size of the project -- it's about the habits you build**. Some specific takeaways:

- **Separation of concerns pays off immediately in testability.** The service layer was trivial to test because it's a pure function with no framework coupling.
- **Dependency injection doesn't require a framework.** A simple factory function achieves the same decoupling that DI containers provide in larger ecosystems.
- **Validation at the boundary matters.** Using Zod at the controller level means the service layer can trust its inputs, keeping business logic clean.
- **Conventional commits make the project's history a learning resource.** Each commit tells a story: starting from a monolithic file, then extracting layers, adding tests, and finally introducing DI.

---

## License

ISC License
