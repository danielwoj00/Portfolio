param(
  [string]$Output = "site"
)

$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repo

if (Test-Path -LiteralPath $Output) {
  if (-not (Test-Path -LiteralPath $Output -PathType Container)) {
    throw "Output path is not a directory: $Output"
  }
  if (Get-ChildItem -LiteralPath $Output -Force | Select-Object -First 1) {
    throw "Output directory is not empty: $Output. Choose a new or empty directory with -Output."
  }
}
New-Item -ItemType Directory -Force $Output | Out-Null
$reportCards = @()
foreach ($report in @(
  @{ Name = "Toolshop suite"; Source = "01-playwright-test-agents\playwright-report"; Target = "playwright-main"; Description = "UI, API, accessibility, visual and known-bug checks." }
)) {
  $sourceIndex = Join-Path $report.Source "index.html"
  if (Test-Path -LiteralPath $sourceIndex -PathType Leaf) {
    $target = Join-Path $Output "reports\$($report.Target)"
    New-Item -ItemType Directory -Force $target | Out-Null
    Copy-Item (Join-Path $report.Source "*") $target -Recurse -Force
    $link = "<a class=""button"" href=""reports/$($report.Target)/index.html"">Open HTML report</a>"
  } else {
    $link = '<p class="missing">Report not generated in this build. Run the suite first.</p>'
  }
  $reportCards += "<article class=""card""><h3>$($report.Name)</h3><p>$($report.Description)</p>$link</article>"
}

$dogfoodTarget = Join-Path $Output "reports\dogfood"
New-Item -ItemType Directory -Force $dogfoodTarget | Out-Null
Copy-Item "02-dogfood-exploratory\reports\*" $dogfoodTarget -Recurse -Force

$html = @"
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>QA Portfolio - Test Results</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 1000px; margin: 3rem auto; padding: 0 1.25rem; color: #172033; line-height: 1.6; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }
    .card { border: 1px solid #cbd5e1; border-radius: 12px; padding: 1.25rem; }
    .note { background: #f1f5f9; padding: 1rem; border-radius: 8px; }
    .button { display: inline-block; background: #075985; color: white; border-radius: 6px; padding: .5rem .8rem; }
    a { color: #075985; }
    .missing { color: #9a3412; }
  </style>
</head>
<body>
  <h1>QA portfolio: test results</h1>
  <p>Open a report to see individual tests, failures, retries and available attachments for the run that produced it.</p>
  <div class="note"><strong>How to interpret results:</strong> some tests pass by detecting a known defect signature, not by confirming a defect-free application. Other checks use Playwright's expected-failure marker, which can hide unrelated failures. Open test details for the actual observation or error. External demo sites can also change.</div>
  <h2>Playwright reports</h2>
  <div class="grid">
    $($reportCards -join "`n    ")
  </div>
  <h2>Exploratory evidence</h2>
  <p>These Markdown reports contain observations and screenshots. They are exploratory leads, not a verified aggregate defect count.</p>
  <ul>
    <li><a href="reports/dogfood/toolshop-bugged-2026-12-28/report.md">Toolshop</a></li>
    <li><a href="reports/dogfood/demoqa.com-2026-12-28-151647/report.md">DemoQA</a></li>
    <li><a href="reports/dogfood/the-internet.herokuapp.com-2026-12-28-151608/report.md">The Internet</a></li>
  </ul>
  <p>For local use, serve the HTML reports with <code>npx playwright show-report</code> from each project. On GitHub, reports are also available as workflow artifacts.</p>
</body>
</html>
"@
Set-Content -Path (Join-Path $Output "index.html") -Value $html -Encoding utf8

Write-Host "Built $Output"
