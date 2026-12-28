# Toolshop bugged exploratory report

- Date: 2026-12-28
- URL: https://with-bugs.practicesoftwaretesting.com
- Mode: `practice`
- Tool: `agent-browser 0.45.1` plus Playwright 1.66.1
- Scope: homepage copy, search, category/eco filters, sorting, cart, login route
- Session length: bounded dogfood session in this iteration; not claimed as a complete 45-minute session
- Independent human review is not documented. The screenshot records the
  homepage, not separate evidence for each finding or reproduction; detailed
  logs from both runs are not retained here.

## Summary

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 2 |
| Medium | 3 |
| Low | 1 |
| **Reported twice, pending human review** | **6** |
| Reported once, pending reproduction and review | 1 |
| **Findings listed** | **7** |

## Findings

### BUG-01 - Eco-friendly filter does not filter

- Severity: High
- Reproduced: 2/2 runs
- Clean site: 9 eco-friendly products
- Bugged site: first 9 default products remain
- Evidence: [homepage screenshot](homepage.png)
- Related check: [known-bugs.spec.ts](../../../01-playwright-test-agents/tests/refined/known-bugs.spec.ts)
  checks the first product only, not whether all results are eco-friendly.

### BUG-02 - Price low-to-high sort is reversed

- Severity: High
- Reproduced: 2/2 runs
- Bugged prices began at $125.23 instead of the lowest price
- Evidence: [homepage screenshot](homepage.png)
- No price-sort regression test is present in the current suite.

### BUG-03 - Name A-Z sort is reversed

- Severity: Medium
- Reproduced: 2/2 runs
- Expected ascending names; bugged first page began with Wood Saw and moved backward
- Evidence: [homepage screenshot](homepage.png)
- The current [name-sort check](../../../01-playwright-test-agents/tests/refined/known-bugs.spec.ts)
  checks ascending product names. This does not establish which checks ran in
  the original exploratory session.

### BUG-04 - Search results are returned in reverse order

- Severity: Medium
- Reproduced: 2/2 runs
- Searching `hammer` returned the expected set but reverse order
- Evidence: [homepage screenshot](homepage.png)

### BUG-05 - Eco filter and product cards show inconsistent ECO branding

- Severity: Medium
- Reproduced: 2/2 runs
- Bugged cards prepend `ECO` to products that may not match eco selection
- Evidence: [homepage screenshot](homepage.png)

### BUG-06 - Navigation and sort copy contain typos

- Severity: Low
- Reproduced: 2/2 runs
- `Contakt`, `Sorth`, `Serch`
- Evidence: [homepage screenshot](homepage.png)
- Regression: [known-bugs.spec.ts](../../../01-playwright-test-agents/tests/refined/known-bugs.spec.ts)

### BUG-07 - Brand filter labels are synthetic and inconsistent (pending reproduction)

- Severity: Low
- Reproduced: 1/1 run
- Bugged site presents `Brand name 1` through `Brand name 10`
- Confirm twice requirement: pending; kept outside the severity count until second confirmation

## Reconfirmation policy

The session report records two observations for six findings, included in the
severity totals. BUG-07 was recorded once and is excluded. All seven remain
exploratory leads until independently reviewed; the retained screenshot alone
does not substantiate both observations for every finding.
