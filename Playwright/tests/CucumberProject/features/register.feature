Feature: User Registration Functionality

Scenario: Verify that user able to do successful registration with valid data
Given user navigate to the registration page
When user selects gender
And user enters the registration details
And user clicks Register
Then user sholud register successfully

Scenario: Verify user cannot register with an already registered email
Given user navigate to the registration page
When user selects gender
And user enters the registration details
And user clicks Register
Then user should see email already exists error message




