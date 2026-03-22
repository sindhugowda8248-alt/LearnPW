Test Cases: VWO Login Page
Field	Value
Version	1.0
Author	QA Team
Date	2026-03-20
Total Test Cases	5

Test Case Format
Each test case follows this structure:

Field	Description
TC ID	Unique identifier (TC-001, TC-002, ...)
Title	Brief description of what is tested
Preconditions	What must be true before the test
Steps	Step-by-step instructions
Expected Result	What should happen
Priority	High / Medium / Low
Category	Smoke / Functional / Negative
Spec File	Corresponding Playwright spec file

Test Cases

### TC-LOGIN-INV-001
**Title:** Verify login fails with an Arabic email address
**Preconditions:** VWO login page (`https://app.vwo.com/#/login`) is loaded and accessible.
**Steps:**
1. Navigate to the VWO login page.
2. Enter Arabic characters in the email address field (e.g., `المستخدم@vwo.com`).
3. Enter any standard string in the password field (e.g., `testpassword123`).
4. Click the 'Sign In' button.
**Expected Result:** The system should reject the login attempt. A validation message such as "Please enter a valid email address" should be displayed, and the form should not be submitted to the server.
**Priority:** High
**Category:** Negative
**Spec File:** `invalid_login.spec.js`

### TC-LOGIN-INV-002
**Title:** Verify login fails with a Chinese email address
**Preconditions:** VWO login page (`https://app.vwo.com/#/login`) is loaded and accessible.
**Steps:**
1. Navigate to the VWO login page.
2. Enter Chinese characters in the email address field (e.g., `用户测试@vwo.com`).
3. Enter a standard password string.
4. Click the 'Sign In' button.
**Expected Result:** The system should fail client-side validation. A user-friendly error message indicating that the email format is invalid should appear under the email field.
**Priority:** High
**Category:** Negative
**Spec File:** `invalid_login.spec.js`

### TC-LOGIN-INV-003
**Title:** Verify login fails with dummy/random alphanumeric text lacking valid email format
**Preconditions:** VWO login page (`https://app.vwo.com/#/login`) is loaded and accessible.
**Steps:**
1. Navigate to the VWO login page.
2. Enter a random dummy string in the email field (e.g., `dummy123xyz`).
3. Enter a dummy string in the password field.
4. Click the 'Sign In' button.
**Expected Result:** The login request should be intercepted by client-side validation since `dummy123xyz` does not contain a domain structure. A relevant validation error message must be shown.
**Priority:** High
**Category:** Negative
**Spec File:** `invalid_login.spec.js`

### TC-LOGIN-INV-004
**Title:** Verify login fails when domain structure is missing from the email
**Preconditions:** VWO login page (`https://app.vwo.com/#/login`) is loaded.
**Steps:**
1. Navigate to the VWO login page.
2. Enter an email missing a domain extension (e.g., `validuser@domain`).
3. Enter a valid password format.
4. Click the 'Sign In' button.
**Expected Result:** Form validation should trigger highlighting the email field in an error state. An error message indicating "The email address is invalid" must be shown.
**Priority:** High
**Category:** Negative
**Spec File:** `invalid_login.spec.js`

### TC-LOGIN-INV-005
**Title:** Verify login fails when password field is left entirely blank
**Preconditions:** VWO login page (`https://app.vwo.com/#/login`) is loaded.
**Steps:**
1. Navigate to the VWO login page.
2. Enter a structurally valid email address (e.g., `testuser@vwo.com`).
3. Leave the password field completely empty.
4. Click the 'Sign In' button.
**Expected Result:** Form submission is blocked. A client-side validation message must clearly display that the "Password is required" beneath the password field.
**Priority:** High
**Category:** Negative
**Spec File:** `invalid_login.spec.js`

Summary

Priority	Count
High	5
Medium	0
Low	0
Total	5

Category	Count
Smoke	0
Functional	0
Negative	5
