# Public bug-site test plan

This historical plan describes normal expected behavior. The current
[signature checks](../tests/refined/public-bug-sites.spec.ts) instead pass when
specific known symptoms are observed; they do not establish that the pages are
healthy. Correct-behavior demonstrations are in
[defect-demo](../defect-demo/defects.spec.ts).

## Buggy Cars Rating

- Open `/overall`.
- Verify the overall ranking table loads.
- Verify footer social links point to valid, public destinations.
- Known risk: the Twitter link is intentionally/brokenly configured.

## The Internet - Broken Images

- Open `/broken_images`.
- Determine rendered image natural widths.
- Fail if any public demo image has zero natural width.

## The Internet - JavaScript Error

- Open `/javascript_error`.
- Capture page errors.
- Fail if a JavaScript runtime error occurs during load.

## The Internet - Typos

- Open `/typos`.
- Compare the expected sentence with rendered text.
- Fail if the known `won,t` typo is present.
