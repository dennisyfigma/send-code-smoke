# send-code-smoke

Fixtures for hourly `send_code_to_figma` smoke tests in staging and prod.

- `static` (and `main`): plain HTML, CSS and JS, no build step.
- `vite`: Vite + React app with a lockfile.

Neither ships `.figma/make`, so imports exercise Figma's automatic setup. Do not push setup files here.
