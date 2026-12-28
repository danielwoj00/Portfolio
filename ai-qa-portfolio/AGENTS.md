# Repository-wide AI agent rules

- Keep tests deterministic, independent, and based on public practice sites.
- Use Playwright Page Objects and user-facing locators: `getByRole`, `getByLabel`, or `getByTestId`.
- Prefer web-first assertions. Never use `waitForTimeout`, hard sleeps, or `page.waitForNavigation`.
- Keep test data in fixtures. Do not commit secrets or authentication state.
- Exploratory testing is read-only in `no-forms` mode. Only explicitly requested `practice` mode on an authorized practice site may enter non-sensitive practice data, without submitting forms or making changes.
- Exception: only when the user explicitly authorizes login to an account they may use, a single login flow may be completed, preferably by the user in the browser. Do not guess credentials, bypass MFA, create accounts, or retry failed login attempts. After login resume read-only exploration; do not activate logout or other session-changing controls. Never record credentials or authenticated state.
- Treat live-site findings as leads until reproduced twice and manually reviewed.
- Add no network load, scraping, or crawling beyond the scenario under test.
- Run the smallest relevant validation before changing shared files.
