# 01 - Playwright tests and AI-assisted planning

This project uses Playwright to check public practice applications and shows
how an assistant used Playwright's planner MCP to prepare a test plan. The
checks cover:

| Target | What is checked | Code |
|---|---|---|
| Toolshop | Search, filtering, sorting, cart, negative login, API contracts, accessibility and a visual snapshot | [UI tests](tests/refined/), [API tests](tests/api.spec.ts), [page object](pages/shop.page.ts) |
| Expand Testing, The Internet, Sauce Demo and Buggy Cars | Known training defects: broken images, page errors, catalog images and a broken link | [Signature checks](tests/refined/public-bug-sites.spec.ts), [multi-site checks](tests/refined/multi-environment.spec.ts) |
| Expand Testing, The Internet and Sauce Demo | Assertions for correct behavior that fail when the observed training defects occur | [Defect demonstration](defect-demo/defects.spec.ts) |

These are public training sites, not production applications. The checks are
site-specific: `BASE_URL` changes Toolshop's UI target, but does not redirect
the hard-coded Toolshop API or the other demo sites.

## Run and open the report

From this directory, with Node.js installed:

```powershell
npm ci
npx playwright install chromium
npm run test:showcase
```

The showcase combines the main suite and the defect demonstration in one
report. It returns a nonzero test status when assertions fail; the known
training defects are expected to produce red results while still present.
There are no retries in this configuration.

In an interactive terminal Playwright serves and opens the report. Use the
printed URL if the browser does not open; stop the server with Ctrl+C. To
reopen it later, run `npm run report:showcase`, or on Windows double-click
`OPEN-LATEST-REPORT.cmd` in File Explorer. VS Code displays the HTML file as
source when opened in its editor. Keep the report's `data` folder with it.

The report is generated at `reports/latest/index.html`, ignored by Git and
overwritten by the next showcase run. It is not automatically published.
Review reports for local paths and sensitive data before sharing them.

`npm test` instead runs the main Playwright suite with one retry and writes
`playwright-report/`; it does **not** include `defect-demo/`. The same suite
is used by CI. The scripts in [package.json](package.json) also provide tagged
selections. Each run may replace its corresponding local report.

## Interpreting results

- **Ordinary passing checks** assert expected behavior, such as a product
  search or API response. Their success covers only what those checks assert.
- **Known-defect signature checks**, including some tagged `@regression`,
  pass when a specific broken behavior is observed. Green means the symptom
  was detected, not that the application is defect-free. If a site is fixed,
  a signature check may fail and needs review.
- **Red defect-demonstration checks** assert correct behavior without
  `test.fail()`. Their failures show the observed differences in the report.
- **Expected failures:** the accessibility scan uses `test.fail()` after the
  scan. Toolshop bugged-mode checks also use it when `BASE_URL` contains
  `with-bugs`. Playwright counts an expected failure as passed, and the marker
  can mask an unrelated failure; inspect the error and underlying evidence.
- **Skipped:** the cart quantity check is quarantined after a timeout with an
  unestablished cause. The random typo check skips when its typo is absent.
  Inspect each run for actual skips; do not treat them as passes.

For a historical example, the
[selected main-run data](evidence/main-run.json) records 38 tests on
2026-12-28: 29 ordinary passes, six passing defect-signature checks, one
expected accessibility failure and two skips. Playwright's summary for that
run is 36 passed and two skipped; it includes the expected failure and the six
signature checks. These numbers describe that run, not every future run.
The six signatures are not a count of six independent root causes. Test names
and assertions may have changed since that run; the data is not a current result.

To investigate the quarantined cart check separately:

```powershell
$env:RUN_QUARANTINE = "1"
npm test -- --grep @quarantine
Remove-Item Env:RUN_QUARANTINE
```

## Report access through CI and GitHub Pages

The [workflow](../../.github/workflows/ci.yml) is configured at the enclosing
repository root. Once pushed there, it runs the main Playwright
suite with `npm test` on pushes, pull requests and manual dispatch, then uploads
`playwright-main-report` as an Actions artifact when the report exists.
Artifacts have limited retention and availability depends on repository access.
The workflow does not run or publish the separate showcase configuration.

The workflow also builds a site with [build-site.ps1](../build-site.ps1) and
deploys it with the official Pages actions only from the `main` branch after
the test steps have run. It copies the CI-generated main Playwright suite HTML
report, not `reports/latest/`. The site's current UI label is
**Toolshop suite**, although the suite also includes checks on other practice sites.
The workflow can deploy after test failures and then fail the job, so check
both the deployment and test results.

No public Pages URL is established here. To publish one, the owner must:

1. Review the intended report and attachments for sensitive data before
   publishing; Pages may be publicly accessible.
2. Push the enclosing repository, including `ai-qa-portfolio` and the
   root-level workflow, to GitHub and ensure this workflow runs from `main`;
   the configured deployment does not run from a branch named `master`.
3. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Run or rerun **Portfolio QA CI** from `main` after enabling Pages. Once
   the workflow and deployment succeed, open the URL shown in Pages settings
   and select **Toolshop suite**. Alternatively, download the
   `playwright-main-report` artifact from the Actions run and open it with
   `npx playwright show-report path\to\playwright-main-report.zip`.

The push, workflow execution and Pages setup have not been verified here.
Pages shows the report from a deployed run, not a permanent archive of every
run. For local site preview, run `..\build-site.ps1` from this directory
after generating the main report; a missing report is displayed as missing.
The output directory must be new or empty. Use
`..\build-site.ps1 -Output site-preview` if the default `site` contains files.

## AI assistance and review

### A traceable example

1. **Input:** the task was to examine intentionally defective demo sites and
   plan checks for observed behavior. The exact planner input was not retained.
   The separate [cart-planning prompt](.github/prompts/playwright-test-plan.prompt.md)
   requests an add-to-cart plan at `specs/coverage.plan.md`; that output file
   is not currently present. This prompt is not recorded as used for the
   known-defects plan.
2. **AI-assisted output:** this assistant explored the sites using Playwright
   test MCP and used `planner_save_plan` to save the
   [multi-environment plan](specs/multi-environment.plan.md). The assistant
   prepared the plan content; the last scenario was added after the MCP save.
3. **Review and change:** the assistant wrote and ran the checks. For example,
   an earlier `test.fail()` check was changed into an assertion of the
   specific JavaScript-error signature. The original change was recorded in
   the former standalone project's Git history; it is not part of the enclosing
   repository's history. This is a signature check, not an assertion that the
   page is healthy.
   The separate [red test](defect-demo/defects.spec.ts) checks that no uncaught
   JavaScript error occurs.
4. **Verification:** [selected data from two runs](evidence/demo-runs.json)
   records four signature checks passing in each run, without retries. The
   assistant ran them; an independent human review or human rerun is not
   recorded. The [screenshots](evidence/) and test code are available for
   a reviewer to inspect.

The configured planner, generator and healer definitions are in
[agents](.github/agents/), with reusable [prompts](.github/prompts/). The
cart generator prompt requires a plan created first by the cart-planning prompt;
the referenced plan does not exist until that step succeeds. The
older [Toolshop plan](specs/toolshop.plan.md) and
[draft](tests/generated/generated-smoke.spec.ts) are retained for context,
but their original autonomous agent execution was not independently recorded.
Configuration, a draft or a prompt alone is not evidence that an agent ran.
The healer instructions prohibit hiding application defects, but no
autonomous healer run is claimed.

### Document the next real run

The tracked [MCP configuration](.vscode/mcp.json) defines a `playwright-test`
stdio server using `npx playwright run-test-mcp-server` and
[the agent configuration](playwright.agent.config.ts), which includes
[the seed](seed.spec.ts). To use it, open this project directory as the VS Code
workspace, install its dependencies with `npm ci`, and install Chromium with
`npx playwright install chromium`. VS Code must support MCP; start or approve
the server using its MCP controls. The file's presence does not mean the
server is currently connected. If the client does not load the workspace
configuration, configure the same command, arguments and working directory
manually in an MCP-capable client. Regular `npm test` does not require MCP.

For an authorized target, save:

1. The actual prompt, date, scope, tool/agent identity and permissions.
2. The unmodified agent output or plan and links to the resulting code.
3. What a human checked or changed, with a real diff and the reason.
4. The command, actual outcome and a sanitized report or artifact reference.
   Mark missing steps as not executed; review evidence before publishing it.

## Limitations

Public sites can change, be unavailable or behave differently between runs.
The eco-filter check excludes one known default first product; it does not
prove that every returned product is eco-friendly.
The random typo is nondeterministic. A sort-order test failed in one run and
passed in the next; its cause has not been established. Known Toolshop
bugged-mode checks have timing limitations, including reading a product list
before an update is confirmed. No claim is made that this suite detects every
defect or that an independently run autonomous generator or healer produced
the retained tests.
