Prompt: Implement Assertions & Validations in Playwright Loan Test

You are a senior QA automation engineer specializing in Playwright.

I have an existing working end-to-end Loan Creation test for a NetSuite-based application. 
The flow is stable, but it currently lacks proper assertions and business validations.

🎯 Your Task
Refactor the existing Playwright test by adding strong assertions and validations to ensure 
it becomes a reliable, production-grade automated test (not just a scripted flow).

1. try to create loan with empty mandatory fields and verify error messages are displayed
2. try to create loan with invalid data and verify error messages are displayed
3. try to create loan with past date and verify error message is displayed
4. try to create loan with future date and verify error message is displayed
5. try to create loan with zero amount and verify error message is displayed
6. try to create loan with negative amount and verify error message is displayed
7. try to create loan with non-numeric amount and verify error message is displayed
8.  try to create loan with installment amount equal to total loan amount and verify loan is created successfully
11. try to create loan with installment amount not dividing total loan amount evenly and verify error message is displayed
12. try to create loan with installment amount dividing total loan amount evenly and verify loan is created successfully
13. try to create loan with installment start date in the past and verify error message is displayed
14. try to create loan with installment start date in the future and verify error message is displayed
15. try to create loan with installment start date today and verify loan is created successfully
16. try to create loan with missing installment start date and verify error message is displayed
17. try to create loan with non-date installment start date and verify error message is displayed
18. try to create loan with installment start date in invalid format and verify error message is displayed
19. try to create loan with missing total loan amount and verify error message is displayed
20. try to create loan with non-numeric total loan amount and verify error message is displayed
21. try to create loan with negative total loan amount and verify error message is displayed
22. try to create loan with zero total loan amount and verify error message is displayed
23. try to create loan with missing installment amount and verify error message is displayed
24. try to create loan with non-numeric installment amount and verify error message is displayed
25. try to create duplicate loan and verify error message is displayed
26. try to create loan while another loan is pending and verify error message is displayed