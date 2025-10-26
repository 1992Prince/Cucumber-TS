@smoke @login 
Feature: Login Feature
    As a user
    I want to log in to the application
    So that I can access my account

    Background:
        Given I navigate to facebook page
        When I validate the page title
    
    Scenario: Successful login with valid credentials
        #Given I navigate to facebook page
        #When I validate the page title
        Then I enter the username as "testuser"
        And I enter the password as "testpassword"
        And I click on login button

    Scenario: Successful login with different credentials
        #Given I navigate to facebook page
        #When I validate the page title
        Then I enter the username as "testuser1"
        And I enter the password as "testpassword1"
        And I click on login button
    