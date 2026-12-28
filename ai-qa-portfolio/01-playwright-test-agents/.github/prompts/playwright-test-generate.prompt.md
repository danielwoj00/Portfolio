---
agent: playwright-test-generator
description: Generate tests from a plan
---

Generate tests for the scenarios in the test plan. First verify that the plan
exists. If it is missing, stop and ask the user to run the cart-planning prompt
or provide an existing plan; do not invent its contents.

Test plan: `specs/coverage.plan.md`
