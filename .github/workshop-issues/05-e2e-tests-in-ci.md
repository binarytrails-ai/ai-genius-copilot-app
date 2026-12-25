---
title: Run the Playwright tests in CI
labels: enhancement
---

## Context

The repository has Playwright tests for the most important kiosk journeys, but CI only runs the type check, unit tests and build. An agent can break ordering and still get a green pull request.

## Scope / files

- `.github/workflows/ci.yml`: a separate job for the end-to-end tests
- `playwright.config.ts`: only if CI needs it

## Acceptance criteria

- [ ] Every pull request runs `npm run test:e2e` in its own job, alongside the existing one
- [ ] The job installs only Chromium and its system dependencies
- [ ] The HTML report is uploaded when a test fails
- [ ] The workflow keeps its read-only `contents` permission
- [ ] A deliberately broken order flow turns the job red; remove the break before merging
- [ ] The job passes on the final version of the pull request

## Out of scope

New end-to-end tests, more browsers and visual regression tests.

## Dependencies

None.
