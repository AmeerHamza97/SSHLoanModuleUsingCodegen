🤖 Prompt: Implement Assertions & Validations in Playwright Loan Test

You are a senior QA automation engineer specializing in Playwright.

I have an existing working end-to-end Loan Creation test for a NetSuite-based application. The flow is stable, but it currently lacks proper assertions and business validations.

🎯 Your Task

Refactor the existing Playwright test by adding strong assertions and validations to ensure it becomes a reliable, production-grade automated test (not just a scripted flow).

🔐 1. Login Page Validations

Add assertions to verify:

Login page is loaded correctly
Logo is visible
Successful login is confirmed (Dashboard is visible)

Use expect() for all validations.

📊 2. Dashboard Validations

Ensure:

Dashboard page is fully loaded
Key navigation elements (e.g., Loan Request link) are visible
🧾 3. Loan Request Page Validations

Validate:

Loan Request page is successfully opened
Page header or table is visible
Create New button is visible and clickable
📝 4. Loan Creation Form Validations (CRITICAL)

Before submitting the form, validate:

Loan Type is correctly selected
Loan Amount field contains correct value
Number of Installments is correctly filled
Installment Start Month is correctly selected
Loan Reason textarea contains expected text

Ensure all validations use expect().

📅 5. Date Picker Validation
Ensure selected date is correctly reflected in the input field
Do NOT rely on unstable DOM selectors
Validate final value of the input after selection
🚀 6. Submit Validation

After clicking Submit:

Validate success message OR confirmation UI appears
Validate no error message is shown
Validate navigation OR status change is successful
📄 7. Loan View Page Validation (BUSINESS CRITICAL)

After record creation, validate persisted data:

Loan Amount matches input
Loan Type matches selection
Installment Count matches input
Installment Start Month matches selected date
Loan record is successfully created and visible
🧪 8. Test Quality Improvements
Replace weak checks with strong Playwright expect() assertions
Remove unnecessary goto() calls for validation
Use stable locators (role-based or attribute-based preferred)
Remove conditional UI checks unless absolutely required
Ensure test failures clearly indicate business logic failure, not UI timing issues
🚀 Expected Output

Provide:

Fully updated Playwright test code
Strong assertions added at every critical step
Clean, readable, and maintainable structure
No flaky waits or unnecessary delays
🎯 Goal

Convert this script into a robust, enterprise-grade automated test that validates both UI behavior and business logic for Loan creation in a NetSuite environment.




/*Prompt Message:

Use the prompt file Prompts/Loan/improve-assertions.prompt.md to refactor and improve my existing Playwright Loan Creation test.

The test is already working, but it needs strong assertions, validations, and business checks.

Please:

Read and apply all instructions from the prompt file
Enhance the existing test without breaking the flow
Add proper Playwright expect() assertions at each critical step
Ensure validations cover login, loan creation, submission, and record verification
Remove weak checks and replace with strong assertions
Keep the test stable and production-ready

Return the improved Playwright test code only.*/