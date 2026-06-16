# TrustFolio — Automated Test Suite

## About
End-to-end automation test suite for TrustFolio, a web-based investment management application. Built using JavaScript and Playwright.

## Tech Stack
- **Language:** JavaScript
- **Framework:** Playwright
- **Browsers:** Chromium, Firefox, WebKit
- **Test Type:** End-to-End (E2E), UI Testing

## Test Coverage

### Login Page (4 tests)
| Test | Type | What it verifies |
|------|------|-----------------|
| Sign in | Positive | Valid credentials → redirects to dashboard |
| Wrong password | Negative | Invalid credentials → shows error message |
| Forgot password link | UI | Link exists and navigates to forgot password page |
| Register link | UI | Link exists and navigates to register page |

### Register Page (3 tests)
| Test | Type | What it verifies |
|------|------|-----------------|
| Register new user | Positive | Valid details → account created → dashboard |
| Duplicate email | Negative | Existing email → shows "already registered" error |
| Short password | Negative | Password < 6 chars → shows validation error |

### Forgot Password Page (2 tests)
| Test | Type | What it verifies |
|------|------|-----------------|
| Request OTP | Positive | Valid email → OTP request sent |
| Non-existent email | Negative | Invalid email → shows "no account found" error |

## Test Results Summary
- **Total Tests:** 10
- **Positive Tests:** 4
- **Negative Tests:** 4
- **UI Tests:** 2
- **Screenshots:** Captured before and after key actions

## Features
- Organized with `test.describe()` for grouping
- `beforeEach` hooks to avoid repeated code
- Screenshots on key test steps for evidence
- Tests both happy path and error scenarios
- Cross-browser testing (Chrome, Firefox, Safari)

## How to Run

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests
npx playwright test

# Run with browser visible
npx playwright test --headed

# View HTML report
npx playwright show-report
```

## Project Structure
```
playwright-automation-tests/
├── tests/
│   └── trustfolio.spec.js    ← All test cases
├── playwright.config.js       ← Playwright settings
├── package.json               ← Project dependencies
└── README.md                  ← This file
```

## Author
**Ayush Kumar**
- Automation Tester
- JavaScript | Playwright | API Testing
