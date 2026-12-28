# Dogfood exploratory report: The Internet

- Date: 2026-12-28
- URL: https://the-internet.herokuapp.com/
- Scope: `the-internet.herokuapp.com`; no off-site navigation
- Mode: `no-forms`; no login
- Charter: explore discovered examples, navigation, visible UI and browser errors.
- Tool: VS Code integrated browser; the project skill was read directly because
  it was not discoverable from the enclosing workspace.
- Time: approximately 1 minute; budget 10 minutes.
- Browser actions: 17; budget 25. Neither limit was reached.
- Stop reason: completed a bounded sample of three discovered examples.
- Findings: 3 observations reproduced twice; all remain leads because human
  review was not recorded.

## Actions

1. Opened the home page and inspected the available example links.
2. Opened **Broken Images**, inspected image dimensions, reloaded and repeated
   the inspection. Previewed and saved a screenshot.
3. Returned home, opened **JavaScript onload event error** and reloaded it.
4. Returned home, opened **Disappearing Elements**, inspected and reloaded the
   menu, followed its **About** link, then reloaded the destination. Previewed
   and saved a screenshot.

No form was filled or submitted, and no login was attempted.

## 1. Two images fail to render

- Status: observed twice, pending human review; intentional training example.
- Severity: Medium for the demonstrated missing content.
- Steps: open the home page, select **Broken Images**, inspect the images and
  reload.
- Expected: images normally render their referenced content; this example is
  explicitly labeled as broken and is designed to demonstrate the failure.
- Actual: the first two images showed broken-image placeholders; `asdf.jpg`
  and `hjkl.jpg` had natural dimensions of 0 x 0 and the browser showed two
  404 resource errors. The third image loaded.
- Reproduction: the same dimensions and 404 errors were observed on initial
  load and reload.
- Evidence: [screenshot](broken-images.png) and
  [sanitized observation transcript](evidence.md#broken-images).

## 2. JavaScript error on page load

- Status: observed twice, pending human review; explicitly described as intentional by the site.
- Severity: Medium for the demonstrated script failure.
- Steps: open the home page, select **JavaScript onload event error**, inspect
  browser page errors and reload.
- Expected: application pages normally execute their onload handlers without
  uncaught exceptions; this example deliberately demonstrates the opposite.
- Actual: the page emitted `TypeError: Cannot read properties of undefined
  (reading 'xyz')` from its onload handler.
- Reproduction: the same error was observed on initial load and reload.
- Evidence: [sanitized observation transcript](evidence.md#javascript-onload-error).

## 3. About navigation leads to a missing page

- Status: observed twice, pending human review; intentionality of this destination was not established.
- Severity: Low, in the context of a public practice example.
- Steps: open the home page, select **Disappearing Elements**, select **About**
  and reload the resulting page.
- Expected: a visible About link normally opens the destination it names.
- Actual: the destination `/about/` displayed **Not Found**. The first
  navigation showed a 404 console error; the reload returned HTTP 404.
- Reproduction: the Not Found page appeared on the initial navigation and
  reload.
- Evidence: [screenshot](about-not-found.png) and
  [sanitized observation transcript](evidence.md#about-destination).

## Checks not completed and limitations

- The disappearing-elements example showed Home, About, Contact Us and
  Portfolio on both observations; its described changing-menu behavior was not
  demonstrated in these two loads. Other menu links were not followed.
- Most examples, authenticated behavior, form interactions, accessibility and
  cross-browser behavior were not tested. No absence of defects is implied.
- The browser surfaced failed DNS requests to third-party analytics. Network
  request filtering was not configured, so navigation stayed on the target
  hostname but network-level isolation of automatic requests was not enforced.
- Findings on this intentionally defective practice site are not evidence of
  defects in a production application.
