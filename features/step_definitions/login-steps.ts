import { Given, When, Then } from '@cucumber/cucumber';

Given('I navigate to facebook page', function () {
           console.log("Navigating to facebook page");
         });


When('I validate the page title', function () {
              console.log("Validating the page title");
         });

// Then('I enter the username as testuser', function () {
//               console.log("Entering the username as testuser");
//          });


// Then('I enter the password as testpassword', function () {
//           console.log("Entering the password as testpassword");
//          });

Then('I click on login button', function () {
          console.log("Clicking on login button");
         });

// Then('I enter the username as testuser1', function () {
//           console.log("Entering the username as testuser1");
//          });

// Then('I enter the password as testpassword1', function () {
//           console.log("Entering the password as testpassword1");
//          });

Then('I enter the username as {string}', function (string) {
          console.log(`Entering the username as ${string}`);
         });

Then('I enter the password as {string}', function ({string}) {
          console.log(`Entering the password as ${string}`);
         });

Then('I select the country and city', function (dataTable) {
          const rows = dataTable.hashes();
          console.log(`Selecting country: ${rows[0].country} and city: ${rows[0].city}`);
          console.log(`Selecting country: ${rows[1].country} and city: ${rows[1].city}`);
         });