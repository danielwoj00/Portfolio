# AI-assisted QA portfolio

[![Portfolio QA CI](https://github.com/danielwoj00/Portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/danielwoj00/Portfolio/actions/workflows/ci.yml?query=branch%3Amain)

[Live test report](https://danielwoj00.github.io/Portfolio/reports/playwright-main/)

This portfolio demonstrates UI, API, accessibility and visual testing with
Playwright, alongside exploratory testing of public practice applications.
It combines test code, reports and examples of AI-assisted test development.

I draw on my test automation experience and knowledge of Playwright to guide
AI-assisted work and explore how familiarity with a framework can speed up
building automated tests. No measured speedup is claimed.

[Explore the tests](01-playwright-test-agents/) |
[See exploratory reports](02-dogfood-exploratory/#reports-and-limitations) |
[Run the suite](#quick-start)

## What is included

| Project | What it demonstrates | Evidence |
|---|---|---|
| [Playwright tests and AI-assisted planning](01-playwright-test-agents/) | TypeScript tests using Page Objects, API response schemas, accessibility and visual checks | [Test code](01-playwright-test-agents/tests/), [historical run data and screenshots](01-playwright-test-agents/evidence/) |
| [Dogfood exploratory testing](02-dogfood-exploratory/) | A reusable agent-guided workflow for exploring a supplied website and reporting observations | [Toolshop](02-dogfood-exploratory/reports/toolshop-bugged-2026-12-28/report.md), [DemoQA](02-dogfood-exploratory/reports/demoqa.com-2026-12-28-151647/report.md), [The Internet](02-dogfood-exploratory/reports/the-internet.herokuapp.com-2026-12-28-151608/report.md) |

These are practice applications, not production systems. Some exercises
deliberately demonstrate defects; exploratory observations remain leads until
reviewed.

## Dogfood: exploratory testing from a URL

Dogfood provides a ready-to-use exploratory testing skill. After the
[one-time VS Code and browser setup](02-dogfood-exploratory/README.md#prerequisites-and-launch),
provide a website you are authorized to test in a Copilot-harness chat:

```text
/dogfood-safe https://example.com/
```

The agent explores the site, investigates observations and saves a report.
It adapts to what it finds rather than running a fixed test suite. By default,
the session is read-only and limited to 10 minutes or 25 browser actions;
findings require review. The [Dogfood guide](02-dogfood-exploratory/README.md)
also explains Local chat usage, login authorization and other safety limits.

## AI assistance and evidence

An assistant explored demo sites using Playwright's planner MCP, saved a
[test plan](01-playwright-test-agents/specs/multi-environment.plan.md), and
wrote and ran checks for specific defect signatures. Selected results from
two runs are available in [demo-runs.json](01-playwright-test-agents/evidence/demo-runs.json).
An independent human review or rerun of that example was not recorded.

Some checks pass when a known defect signature is observed, so a green result
does not always mean the application is healthy. The main suite also contains
an expected failure and skipped checks; inspect the report for their causes.
The [detailed guide](01-playwright-test-agents/README.md#interpreting-results)
explains how to interpret them and documents the limits of the agent setup.

## Quick start

From the repository root, with Node.js LTS and Windows PowerShell:

```powershell
Set-Location ai-qa-portfolio\01-playwright-test-agents
npm ci
npx playwright install chromium
npm test
# Close the report server with Ctrl+C before continuing.

Set-Location ..
.\build-site.ps1
```

`npm test` runs the main suite and generates a local HTML report. The output
directory for the site must be new or empty; if `site` already contains files,
choose another with `.\build-site.ps1 -Output site-preview`. For a combined
report that also includes intentionally failing defect demonstrations, see the
[showcase instructions](01-playwright-test-agents/README.md#run-and-open-the-report).

## CI and publication

The [GitHub Actions workflow](../.github/workflows/ci.yml) is configured to run
the main suite and deploy its report to GitHub Pages from `main`. See
[report access and setup](01-playwright-test-agents/README.md#report-access-through-ci-and-github-pages).
