@echo off
set "report=%~dp0reports\latest\index.html"
if not exist "%report%" (
  echo No latest report exists. Run npm run test:showcase in this project first.
  pause
  exit /b 1
)
start "" "%report%"
