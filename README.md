# Jones Automation Exercise

Automation of the contact form on [https://test.netlify.app/](https://test.netlify.app/) using the Playwright library (Node.js).

## What the automation does

1. Opens the landing page.
2. Fills in the **Name, Email, Phone, Company** and **Website** fields.
3. **Bonus:** changes **Number of Employees** from `1-10` to `51-500`.
4. Saves a full-page screenshot of the filled form **before** submitting (`screenshots/form-before-submit.png`).
5. Clicks the **"Request a call back"** button.
6. Waits for the Thank You page, logs a success message to the console, and saves a second screenshot of the Thank You page as evidence.

If anything fails, the script logs the error, saves a `screenshots/failure.png` for debugging, and exits with a non-zero exit code (useful for CI).

## Setup

Requires [Node.js](https://nodejs.org/en/download/) (v18+ recommended).

```bash
npm install
npx playwright install chromium
```

## Run

```bash
node form-automation.js
```

Expected console output:

```
Navigating to https://test.netlify.app/ ...
Filling in the contact form...
Changing Number of Employees to 51-500...
Screenshot saved: screenshots/form-before-submit.png
Clicking "Request a call back"...
SUCCESS: Reached the Thank You page (https://test.netlify.app/thank-you.html?name=...&email=...&phone=...&company=...&website=...&number_of_employees=51-500)
Screenshot saved: screenshots/thank-you-page.png
```

## Implementation notes

- **Resilient locators:** each field is located by its visible label (Playwright's recommended, user-facing approach) with a fallback to the input's `name` attribute, so the script survives minor markup changes.
- **Visible + slowed-down browser:** the browser currently runs with `headless: false` and `slowMo: 500` (a 500ms delay between actions) in `form-automation.js`, so the run is easy to watch step by step. To run faster and invisibly (e.g., in CI), set `headless: true` and remove `slowMo`.
- **Verification:** success is asserted by waiting for the "Thank you" text on the destination page (works for both a custom thank-you page and Netlify's default success page), not just by clicking the button.

## Files

| File                 | Purpose                                                                 |
| -------------------- | ----------------------------------------------------------------------- |
| `form-automation.js` | The automation script                                                   |
| `package.json`       | Dependencies and run script                                             |
| `.gitignore`         | Excludes `node_modules/` and generated screenshots from version control |
| `screenshots/`       | Output screenshots created at runtime                                   |
