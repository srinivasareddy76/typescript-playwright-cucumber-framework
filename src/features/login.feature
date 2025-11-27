


Feature: Login Functionality
  As a user
  I want to be able to login to the application
  So that I can access my account

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I enter username "student" and password "Password123"
    And I click the login button
    Then I should be logged in successfully
    And I should see the logout button

  Scenario: Failed login with invalid username
    When I enter username "invaliduser" and password "Password123"
    And I click the login button
    Then I should see an error message "Your username is invalid!"

  Scenario: Failed login with invalid password
    When I enter username "student" and password "invalidpassword"
    And I click the login button
    Then I should see an error message "Your password is invalid!"

  Scenario: Failed login with empty credentials
    When I enter username "" and password ""
    And I click the login button
    Then I should see an error message "Your username is invalid!"

  Scenario: Failed login with empty username
    When I enter username "" and password "Password123"
    And I click the login button
    Then I should see an error message "Your username is invalid!"

  Scenario: Failed login with empty password
    When I enter username "student" and password ""
    And I click the login button
    Then I should see an error message "Your password is invalid!"

  Scenario: Successful logout after login
    When I enter username "student" and password "Password123"
    And I click the login button
    Then I should be logged in successfully
    When I click the logout button
    Then I should be redirected to the login page


