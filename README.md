# Amazon Automation Assignment (Cypress)

##  Tech Stack

* Cypress (JavaScript)
* LambdaTest Cloud

##  Test Cases

1. Search iPhone → Add to Cart → Print Price
2. Search Galaxy → Add to Cart → Print Price

##  Parallel Execution

Configured via LambdaTest with 2 parallel threads.

##  How to Run Locally

```bash
npm install
npx cypress run
```

##  Run on LambdaTest

```bash
lambdatest-cypress run
```

##  Project Structure

* iphone.cy.js → iPhone test
* galaxy.cy.js → Galaxy test

##  Notes

* Prices are printed in console
* Tests run in parallel on LambdaTest cloud
