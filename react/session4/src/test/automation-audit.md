Engineering Principles --- Automation Testing (Session 1)

Branch

engineering/automation-testing-activity

Prerequisites

npm run test:run completed successfully.

npx playwright test completed successfully.

Coverage report generated using npm run test:coverage.


Section 1 --- Understanding the Test Pyramid

Task 1.1 --- Test Count

Layer              Tool               Tests      Duration

Unit / Component   Vitest + RTL          71       10.96 sEnd-to-End         Playwright            71        15.3 sTotal                           142   26.26 s

Observation

The project contains a balanced combination of fast tests andbrowser-based tests. Unit and component tests execute quickly, whilePlaywright validates complete user interactions.

Task 1.2 --- Test Classification

Test File                      Layer

global-state-bug.test.ts       Unitglobal-state-fixed.test.ts     Unitintern-utils.test.ts           Unitintern-validation.test.ts      Unitgenerate-id.test.ts            UnituseInternForm.test.ts          Unit (Hook)AddInternForm.test.tsx         ComponentInternCard.test.tsx            ComponentInternList.test.tsx            ComponentInternRow.test.tsx             ComponentNavbar.test.tsx                ComponentScoreStats.test.tsx            ComponentPlaywright tests/*.spec.ts   End-to-End

Comment

Some browser tests that verify simple UI behaviour can also be coveredthrough component tests. Component tests execute faster, whileend-to-end tests provide confidence that complete application flows workcorrectly.


Section 2 --- Coverage

Coverage Summary

Metric         Result

Statements     90.80%Branches       86.27%Functions      86.36%Lines          92.40%

Lowest Branch Coverage

File: ScoreStats.tsx

Branch Coverage: 50%

Uncovered Lines: 18--22

Suggested Additional Test

renders ScoreStats when no data is available

Coverage Threshold

The following thresholds were configured temporarily:

coverage: {
  provider: 'v8',
  thresholds: {
    statements: 75,
    branches: 70,
    functions: 75,
    lines: 75,
  },
}

Result: Passed

Observation

All coverage values exceeded the configured threshold. Additional branchtests for ScoreStats.tsx would further improve the report.


Section 3 --- Quality Gate

Task 3.1

The validation message was intentionally changed to an incorrect value.

Result

Related unit test failed immediately.

Expected value and received value were displayed clearly.

Restoring the original code made all tests pass again.

Observation

The failure was detected within a few seconds, preventing the incorrectchange from remaining in the project.

Task 3.2

The button label was temporarily changed from Add Intern to SubmitIntern.

Result

Playwright failed while locating the button.

The HTML report displayed the failed step, locator details, andscreenshot.

Restoring the original text resolved the failure.

Observation

Unit tests provide precise assertion messages, whereas Playwrightprovides browser-level debugging information.

Task 3.3

Feature branch created:

git checkout -b feature/add-score-badge

Quality checks executed:

npm run test:run
npm run test:coverage
npx playwright test

Definition of Done

A feature is considered complete only after implementation, testing,coverage verification, and end-to-end validation all succeed.


Section 4 --- CI/CD

Pipeline Stages

Stage          Checks Performed           Merge Block

Every Push     Unit and Component Tests   YesPull Request   Coverage and E2E Tests     YesBefore Merge   Complete Quality Checks    Yes

Pipeline Answers

Trigger:

Every push

Every pull request to main

needs: unit-tests ensures that E2E tests execute only after unittests succeed.

Unit test job runs:

npm ci

npm run test:run

npm run test:coverage

If coverage fails, the E2E stage does not execute.

Coverage thresholds in vitest.config.ts can be used to blockmerges below the required percentage.

Pipeline Health Audit

Check                       Status

test.skip present         NoUnnecessary console.log   Yesfetch without mocking     NoDirect new Date() usage   NoTest longer than 500 ms     AddInternForm.test.tsxFlaky tests                 Not observed


Section 5 --- Automation Audit

Missing Test Layer

Feature             Missing Layer

Attendance Toggle   Unit Test

Suggested Test

Verify attendance toggle logic independently without rendering thecomponent.

Automation Summary

Branch Coverage: 86.27%

Statement Coverage: 90.80%

Slowest Test: AddInternForm.test.tsx

Critical user journeys are covered through Playwright.


Section 6 --- Reflection

Before                                After

Manual verification                   Automated verification

More time required                    Faster validation

Low confidence during refactoring     Higher confidence duringrefactoring

Bugs detected manually                Bugs detected by automated tests

Final Observation

Using multiple testing layers improves confidence before changes aremerged. Unit tests provide fast feedback, component tests verify UIbehaviour, and Playwright validates complete application flows.