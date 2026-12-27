# QA Test Evidence

These screenshots document the AI HR Helpdesk QA practice project using Zoho People, Zia, Postman, Playwright and GitHub Actions. Sensitive information has been removed using cropping and opaque redaction. Test results are unchanged.

| Evidence | What it shows |
| --- | --- |
| [01 - Leave summary](01-ui-leave-summary.png) | Leave balance displayed in the HR application. |
| [02 - Zia leave balance](02-zia-leave-balance.png) | Zia reports 12 days available, 0 days taken for the QA casual leave fixture. |
| [03 - Leave cancellation](03-zia-leave-cancellation.png) | Zia displays a cancellation confirmation; the final updated balance is not fully visible. |
| [04 - TC16A OAuth token generation](04-tc16a-oauth-token-redacted.png) | HTTP 200 and OAuth response fields; all actual token and authorization code values are redacted. |
| [05 - TC16B Invalid authorization code](05-tc16b-invalid-authorization-code.png) | HTTP 200 with an invalid_code error in the body for a deliberately invalid code. |
| [06 - TC17 API assertions](06-tc17-api-assertions-5of5.png) | Postman reports 5/5 passing assertions, including a 12-day QA leave balance and HTTP 200. |
| [07 - TC18 Invalid token observation](07-tc18-invalid-token-http500.png) | Expected HTTP 401 in the assertion; observed HTTP 500 with error details. |
| [08 - Mobile web layout](08-mobile-responsive-layout.png) | Chrome DevTools iPhone 16 viewport emulation shows narrow text and table readability issues. This is not a physical-device test. |
| [09 - TC23 Live UI automation](09-tc23-playwright-live-pass.png) | Local authenticated Playwright Chromium run: 1 passed. |
| [10 - CI workflow runs](10-ci-original-project-two-passes.png) | Two successful GitHub Actions runs in the original private project, not the sanitized portfolio repository. |

The local TC23 authenticated test and credential-free CI regression suite are separate executions. Screenshots are historical test evidence, not a claim that every test or all live Zoho workflows passed in CI.
