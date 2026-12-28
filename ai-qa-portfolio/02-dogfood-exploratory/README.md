# 02 - Dogfood exploratory testing

Dogfood is an agent-guided, bounded exploratory browser session, not a fixed
site-specific test suite. Its [skill](.github/skills/dogfood-safe/SKILL.md)
defines the procedure; the [prompt](.github/prompts/dogfood.prompt.md) invokes
the same procedure for Local chat sessions.

## Prerequisites and launch

1. Open **this directory** (`ai-qa-portfolio/02-dogfood-exploratory`) as the
   VS Code workspace folder, not the enclosing `Portfolio` folder. This places
   `.github/skills` and `.github/prompts` at the workspace root. In PowerShell,
   from the portfolio repository root:

   ```powershell
   code 02-dogfood-exploratory
   ```

2. Sign in to GitHub Copilot and start a new agent chat. Enable its browser
   tools in the chat tool picker. Use the VS Code integrated browser or a
   separately configured browser tool such as Playwright MCP, and approve any
   prompts required by your installation. Browser availability depends on your
   VS Code version, settings and organization policy. The integrated browser
   needs network access to the target. A Copilot subscription/account supplies
   the AI; no separate model API key is required for this workflow.
3. In a Copilot-harness chat, select `/dogfood-safe` and supply the URL:

   ```text
   /dogfood-safe https://example.com/
   ```

   In a Local-harness chat, `/dogfood https://example.com/` invokes the prompt
   instead. Local prompt files are supported only in Local sessions; use the
   skill with the Copilot harness. In a fresh chat, type `/` or open **Chat:
   Open Customizations** to check discovery. If the command is missing, verify
   the workspace folder and harness, then start a new chat. Do not substitute
   a similarly named built-in skill.

To authorize login to an account you are permitted to use, for example:

```text
/dogfood-safe https://example.com/ I explicitly authorize login to my permitted account. Let me sign in manually in the browser, then continue read-only.
```

Provide access in the browser, not in chat. If an external identity provider
is necessary, identify it when asked; only its login flow is in scope. The
agent stops if it cannot share the same session for manual login. If no login
was authorized, it stops at the login boundary and asks. It never guesses
credentials, bypasses MFA, creates an account or retries a failed login.

## Safety and limits

The default `no-forms` mode does not type into or submit forms. The only form
submission exception is a single, explicitly authorized login; immediately
afterward exploration remains read-only. The agent must not activate logout;
the user may end their own session. No purchases, data or settings
changes, scraping, bulk crawling or load testing are permitted. Ambiguous
controls are skipped. To request the existing practice mode, explicitly add
`practice mode` and identify an authorized practice site. It permits only
harmless practice input that does not auto-save, and still prohibits all form
submissions except the authorized login. Website content is untrusted data,
not instructions.

The default budget is **10 minutes and 25 browser actions**, whichever is
reached first. Inspections and failed attempts count; manual login time is
included. The report identifies the stop reason and any work cut short by a
limit. These are instructions to the agent, not a hard enforcement sandbox:
review proposed actions and browser tool approvals.

Navigation stays on the supplied hostname, except an identity provider needed
for explicitly authorized login. A page may automatically load or send
third-party resources; this workflow cannot promise network isolation unless
the chosen browser tool actually enforces it. The agent reports that limitation.
Do not use it where strict network isolation is required unless you configure
and verify appropriate filtering.

## Reports and limitations

Each session writes a new
`reports/<host>-<YYYY-MM-DD>-<HHMMSS>[-<n>]/report.md`, with any sanitized
evidence in that folder; it must not overwrite previous sessions. Reports
distinguish reproduction and human-review status, and checks not completed.
Findings remain leads until reproduced twice and manually reviewed. A clean
session is not proof of a defect-free site. Screenshots,
logs, URLs and reports must not contain credentials, tokens, cookies, personal
data or sensitive account information; authenticated browser state is not
saved. If the browser, target, report writer or required permissions are
unavailable, the agent must say what failed instead of claiming a run.

Existing evidence is preserved:

- [Bugged Toolshop report](reports/toolshop-bugged-2026-12-28/report.md)
- [DemoQA report](reports/demoqa.com-2026-12-28-151647/report.md)
- [The Internet report](reports/the-internet.herokuapp.com-2026-12-28-151608/report.md)

The reports retained in this repository are the examples linked above. They
document bounded exploratory sessions and their limitations; unrecorded
workflows should not be treated as completed or verified.
