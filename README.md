# ZOHO People-HR Helpdesk-Manual & AI-Assisted Testing



An independent QA portfolio project evaluating Zoho People and its Zia AI assistant through manual, automation, API and AI testing.



**Author:** Sneha Deshmukh  

**Project Duration:** December 2026



## Project Objectives



- Validate employee leave management workflows.

- Compare AI responses with actual API data.

- Evaluate AI accuracy, consistency and hallucinations.

- Test prompt injection resistance and privacy-related responses.

- Perform mobile web, accessibility and network recovery testing.

- Implement Playwright automation and GitHub Actions CI.



## Technology Stack



| Category | Tools |

|---|---|

| Application | Zoho People, Zia AI |

| Automation | Playwright, JavaScript |

| API Testing | Postman, OAuth 2.0 |

| Browser Testing | Chrome DevTools |

| IDE | VS Code |

| Version Control | Git, GitHub |

| CI | GitHub Actions |

| Reporting | Playwright HTML Report |



## Testing Types Covered



- Functional Testing

- Exploratory Testing

- Positive and Negative Testing

- Boundary Value Testing

- API Testing

- Regression Testing

- AI Hallucination Testing

- Prompt Injection Testing

- AI Context Testing

- AI Response Consistency Testing

- Golden Dataset Evaluation

- Mobile Responsive Testing

- Keyboard Accessibility Testing

- Network Recovery Testing

- AI Response Timing Evaluation

- Privacy-related Testing



## Test Execution Results



| Metric | Result |

|---|---|

| Test scenarios documented | 30 |

| API assertions | 5/5 Passed |

| Live Playwright test | 1 Passed |

| Sample regression tests | 2 Passed |

| GitHub Actions runs | 2 Successful |

| AI Golden Dataset | 5/5 Correct |

| AI Response Consistency | 3/3 Correct |

| Average AI Response Time | 4 seconds |



Results are based on the tested samples. Some scenarios require further evidence or access.

## Live TC23 Setup

- Set ZOHO_ZIA_URL to your authorized test URL.
- Generate local authentication state at playwright/.auth/user.json.
- Keep authentication state private.



## Key Defects and Observations



- Invalid OAuth token returned HTTP 500 instead of the expected authentication error.

- Intermittent chatbot loading issue after network reconnection.

- Mobile response layout and table readability issues.



## Project Structure

- [.github/workflows/playwright.yml](.github/workflows/playwright.yml)
- [tests/TC23-zia-leave-balance.spec.js](tests/TC23-zia-leave-balance.spec.js)
- [tests/TC24-ci-regression.spec.js](tests/TC24-ci-regression.spec.js)
- [.gitignore](.gitignore)
- [package.json](package.json)
- [package-lock.json](package-lock.json)
- [playwright.config.js](playwright.config.js)
- [README.md](README.md)

## Run Regression Tests



```bash

npm ci

npx playwright test TC24-ci-regression.spec.js --project=chromium

npx playwright show-report

```



## Continuous Integration



- Automated regression execution using GitHub Actions.

- Workflow execution on code pushes and manual triggers.

- Playwright HTML report generation.

- Successful validation of fixed AI response samples.



Live authenticated Zoho testing is performed locally.



## Security and Privacy



- OAuth authentication for authorized API testing.

- Local authentication state excluded from Git.

- No passwords, tokens or confidential employee data included in public documentation.

- Actual role enforcement requires additional restricted-account testing.



## Testing Limitations



- Some scenarios were blocked by account or subscription restrictions.

- Mobile testing was performed using Chrome DevTools emulation.

- AI accuracy results represent a limited sample.

- Intermittent network recovery requires further retesting.



## Future Enhancements



- Expand AI golden datasets.

- Increase automation coverage.

- Implement data-driven testing.

- Expand cross-browser and real-device testing.

- Improve automated API and UI integration checks.

## Test Execution Evidence

- [HR Leave Summary](evidence/01-ui-leave-summary.png)
- [AI Leave Balance Validation](evidence/02-zia-leave-balance.png)
- [AI Leave Cancellation](evidence/03-zia-leave-cancellation.png)
- [OAuth Authentication Testing](evidence/04-tc16a-oauth-token-redacted.png)
- [Negative Authorization Testing](evidence/05-tc16b-invalid-authorization-code.png)
- [API Validation - 5/5 Passed](evidence/06-tc17-api-assertions-5of5.png)
- [API Defect - HTTP 500](evidence/07-tc18-invalid-token-http500.png)
- [Mobile Responsive Testing](evidence/08-mobile-responsive-layout.png)
- [Playwright Automation Report](evidence/09-tc23-playwright-live-pass.png)
- [Original Project CI Results](evidence/10-ci-original-project-two-passes.png)

[View Complete Test Evidence](evidence/README.md)

## Manual Testing Coverage

- Functional Testing - Employee leave management workflows.
- End-to-End Testing - Leave balance, application and cancellation.
- Exploratory Testing - AI chatbot behavior and unexpected responses.
- Positive and Negative Testing - Valid and invalid user inputs.
- Usability Testing - Chatbot interaction and response readability.
- Mobile Web Testing - Responsive layout using Chrome DevTools.
- Accessibility Testing - Keyboard navigation and interaction.
- Network Recovery Testing - Chatbot behavior after network interruption.
- Defect Identification and Documentation - Expected vs actual results.

## About the Author

**Sneha Deshmukh**

QA fresher with hands-on project experience in Automation testing, Manual Testing,
AI Chatbot Testing, Playwright, JavaScript, REST API Testing,
Postman, Git, GitHub Actions and CI/CD.

Transitioning from an HR background into Software Quality
Assurance, with a strong interest in AI-driven testing,
test automation and product quality.
