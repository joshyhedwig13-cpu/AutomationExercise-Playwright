
# Automation Exercise — Playwright UI & API Automation Framework

A test automation portfolio project built using Playwright and TypeScript, demonstrating reusable framework design, UI automation, REST API testing, and CI/CD integration.

**Application Under Test:** https://automationexercise.com

## Technologies Used

- Playwright
- TypeScript
- Node.js and npm
- Git and GitHub
- GitHub Actions
- Visual Studio Code

## Framework Features

- Page Object Model (POM)
- Custom Playwright fixtures
- Reusable API client classes
- Parameterized and data-driven testing
- Positive and negative API testing
- Reusable assertion helpers
- TypeScript interfaces
- Authentication using storageState
- Environment configuration using dotenv
- Parallel test execution
- HTML reporting and Trace Viewer
- Automated CI/CD using GitHub Actions

## Test Coverage

### UI Automation
- Product search functionality
- Authentication setup and login validation
- Reusing authenticated browser sessions

### API Automation
- GET — Retrieve all products
- POST — Search products
- Negative POST — Missing required parameter
- Parameterized product searches: top, shirt, dress
- HTTP status and JSON response validation

## Project Structure

    AutomationExercise-Playwright/
    |
    |-- .github/workflows/
    |   |-- playwright.yml
    |
    |-- api/
    |   |-- ProductsApi.ts
    |
    |-- fixtures/
    |
    |-- pages/
    |   |-- LoginPage.ts
    |   |-- ProductsPage.ts
    |
    |-- test-data/
    |   |-- productSearchData.ts
    |
    |-- tests/
    |   |-- api/
    |   |   |-- products.api.spec.ts
    |   |   |-- search-parameterized.api.spec.ts
    |   |
    |   |-- products.spec.ts
    |   |-- auth.setup.ts
    |   |-- authenticated.auth.ts
    |
    |-- utils/
    |   |-- productAssertions.ts
    |
    |-- playwright.config.ts
    |-- tsconfig.json
    |-- package.json
    |-- .gitignore

## Installation

Clone the repository:

    git clone https://github.com/joshyhedwig13-cpu/AutomationExercise-Playwright.git

Navigate to the project directory:

    cd AutomationExercise-Playwright

Install dependencies:

    npm ci

Install Playwright browsers:

    npx playwright install

## Environment Configuration

Create a `.env` file in the project root.

    AE_BASE_URL=https://automationexercise.com
    AE_EMAIL=your-test-email
    AE_PASSWORD=your-test-password

Use your own test account credentials.

Do not commit `.env` files or saved authentication sessions.

## Running Tests

Run all API tests:

    npx playwright test tests/api --project=chromium

Run parameterized API tests:

    npx playwright test tests/api/search-parameterized.api.spec.ts --project=chromium

Run authentication tests:

    npx playwright test --project=authenticated-chromium

Run TypeScript validation:

    npx tsc --noEmit

Generate an HTML report:

    npx playwright test tests/api --project=chromium --reporter=html

View the latest HTML report:

    npx playwright show-report

## CI/CD Integration

GitHub Actions automatically executes the API test suite when changes are pushed to the main branch or a pull request targets main.

The pipeline performs:

1. Repository checkout
2. Node.js setup
3. Dependency installation
4. Playwright Chromium installation
5. TypeScript validation
6. Automated API test execution
7. HTML report artifact upload

The workflow is defined in `.github/workflows/playwright.yml`.

Authentication-dependent UI tests are currently executed separately from the API CI workflow.

## Test Results

The API automation suite has successfully executed:

**6 passed | 0 failed**

This includes three core API scenarios and three parameterized product-search scenarios.

## Purpose

This independent project demonstrates practical skills in Playwright and TypeScript automation, reusable framework architecture, API validation, debugging, and continuous integration.

The framework is developed for hands-on learning and QA Automation Engineer portfolio development.
