Feature: Login Feature with multiple params
    As a user
    I want to log in to the application
    So that I can access my account

    Background:
        Given I navigate to facebook page
        When I validate the page title
    
    Scenario Outline: Successful login with valid credentials
        Then I enter the username as "<username>"
        And I enter the password as "<password>"
        And I select the country and city
        |country|city|
        |USA    |NYC |
        |Canada |Toronto|
        |India  |Mumbai|
        And I click on login button

    Examples:
        | username   | password     |
        | testuser1  | testpassword1|
        | testuser2  | testpassword2|
        | testuser3  | testpassword3|
    