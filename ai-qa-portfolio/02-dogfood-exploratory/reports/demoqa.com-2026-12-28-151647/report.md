# DemoQA exploratory report

- Date: 2026-12-28
- URL: https://demoqa.com
- Sanitized URL: https://demoqa.com
- Scope: homepage, Elements category, Broken Links - Images page
- Mode: `no-forms`
- Charter: Inspect structure and ordinary read-only image/link behavior; identify visible defects without entering or submitting data.
- Tools: Copilot SDK integrated browser; Playwright browser evaluation
- Elapsed time: approximately 2 minutes
- Action count: 8
- Stop reason: no further useful safe actions remained within the bounded read-only session

## Summary

| Status | Count |
|---|---:|
| Observations reproduced twice, pending human review | 1 |
| Findings requiring unexpected production-defect interpretation | 0 |

## Actions performed

1. Opened the DemoQA homepage.
2. Captured a homepage screenshot.
3. Attempted to use an accessibility reference to open the Elements card; the browser could not resolve the stale reference.
4. Navigated directly to the same-host `/elements` page.
5. Navigated directly to the same-host `/broken` page.
6. Evaluated displayed image resources and captured a sanitized page screenshot.
7. Reloaded the `/broken` page.
8. Re-evaluated the displayed image resources.

No forms, fields, links, buttons, downloads, uploads, purchases, or account controls were activated. No credentials or authenticated state were used.

## Exploratory observation

### Broken demo images remain unloaded on the Broken Links - Images page

- Severity: Low
- Status: observed twice; human review is not documented. This is an intentional
  training example, not a confirmed unexpected defect.
- Reproduction steps:
  1. Open `https://demoqa.com/broken`.
  2. Observe the section labeled `Broken image`.
  3. Re-run the page evaluation after a reload.
- Normal expected result: An image with a valid accessible source should render its pixels.
- Demo intent: The page is explicitly designed as a broken-image/link practice page, so these broken resources are intentional demonstration data. This finding should not be presented as an unexpected production defect.
- Actual result:
  - Two DemoQA image elements had `complete: true` and `naturalWidth: 0` / `naturalHeight: 0`.
  - First observation:
    - `https://demoqa.com/images/Toolsqa.jpg`
    - `https://demoqa.com/images/Toolsqa_1.jpg`
  - Second observation after reload:
    - The same two image URLs again reported zero natural dimensions.
- Evidence: [Broken Links - Images screenshot](broken-links-images.png)

## Checks not completed

- Did not activate the valid or broken links because link navigation could leave the target hostname or external third-party sites.
- Did not test form controls, uploads, downloads, dynamic interactions, authentication, or account features because they were outside `no-forms` read-only mode.
- Did not perform broad crawling or load testing.

## Limitations

- The integrated browser could not use the stale accessibility reference in the first Elements-card click attempt.
- The browser logged third-party advertising/consent and failed ad-resource requests while on DemoQA; network-level isolation was not enforced.
- The external page may automatically load third-party resources. This session did not navigate to or interact with those external hosts.
- A clean session is not proof of a defect-free site.
