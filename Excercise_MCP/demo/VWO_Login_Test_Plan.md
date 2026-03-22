Test Plan: VWO Login Page
Field	Value
Version	1.0
Author	QA Team
Date	2026-03-20
Environment	Production
Browser	Chromium, Firefox, WebKit

1. Introduction
This test plan describes the testing approach for VWO Login Page. It outlines the scope, test strategy, resources, schedule, and deliverables for the testing effort.

2. Objectives
Verify core functionality works as expected
Identify defects before production release
Ensure user flows are complete and error-free
Validate UI elements and navigation

3. Scope
In Scope
* Verification of the standard email and password authentication flow.
* Validation of all input fields (Email address, Password).
* Password visibility toggle functionality.
* Verification of alternative sign-in methods: Google, SSO, and Passkey.
* Validation of "Remember me" functionality.
* Verification of the "Forgot Password?" recovery link.
* Validation of external links (Start a FREE TRIAL, Privacy policy, Terms).
* Verification of page rendering and UI elements structure.

Out of Scope
* Verification of post-login dashboard and authenticated application states.
* Load and performance testing.
* Security penetration testing.
* Deep integration verification of third-party authentication providers (only the trigger and redirection will be tested).

4. Test Strategy
Test Approach
Automation Tool: Playwright with @playwright/test
Test Type: End-to-end functional testing
Browser: Chromium, Firefox, WebKit
Environment: Production

Test Levels
Smoke Testing (critical paths)
Functional Testing (all features)
Negative Testing (invalid inputs, error handling)

5. Test Environment
Component	Details
Application URL	https://app.vwo.com/#/login
Browser	Chromium, Firefox, WebKit
OS	Cross-platform (Node.js)
Framework	Playwright v1.58+
Reporter	HTML + JSON

6. Entry Criteria
Application is deployed and accessible
Test environment is configured
Test data is available
Test cases are reviewed and approved

7. Exit Criteria
All planned test cases executed
All critical/high priority defects resolved
Test report generated and reviewed
No open blockers

8. Test Cases Summary
1. TC_LOGIN_001: Verify successful login with correct email address and password.
2. TC_LOGIN_002: Verify login failure with an invalid email address or password. 
3. TC_LOGIN_003: Verify validation errors when submitting the form with empty email or password fields.
4. TC_LOGIN_004: Verify the functionality of the "Toggle password visibility" button.
5. TC_LOGIN_005: Verify that clicking "Forgot Password?" navigates to the expected recovery view.
6. TC_LOGIN_006: Verify the toggling of the "Remember me" checkbox.
7. TC_LOGIN_007: Verify "Sign in with Google" button triggers the Google authentication sequence.
8. TC_LOGIN_008: Verify "Sign in using SSO" button triggers the SSO sequence.
9. TC_LOGIN_009: Verify "Sign in with Passkey" button triggers the Passkey prompt.
10. TC_LOGIN_010: Verify the "Start a FREE TRIAL" link points to the correct sign-up URL.
11. TC_LOGIN_011: Verify "Privacy policy" and "Terms" links resolve to the correct legal pages.

9. Risk Assessment
Risk	Impact	Mitigation
Application downtime	High	Use stable test environment
Flaky tests	Medium	Implement proper waits, no retries
Environment differences	Medium	Use consistent browser version

10. Schedule
Phase	Duration
Test Planning	1 day
Test Case Design	1 day
Test Execution	1 day
Defect Reporting	Ongoing
Test Closure	1 day

11. Deliverables
 Test Plan (this document)
 Test Cases Document
 Test Execution Report (HTML)
 Defect Reports (Jira tickets)
 Test Summary Report
