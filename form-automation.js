/**
 * Jones Automation Exercise
 * -------------------------
 * Automates the contact form on https://test.netlify.app/ using Playwright.
 *
 * Flow:
 *   1. Open the landing page
 *   2. Fill the Name, Email, Phone, Company and Website fields
 *   3. (Bonus) Change "Number of Employees" from 1-10 to 51-500
 *   4. Take a screenshot of the page BEFORE submitting
 *   5. Click the "Request a call back" button
 *   6. Verify we reached the Thank You page and log it to the console
 *
 * Run with:  node form-automation.js
 * (See README.md for full setup instructions)
 */

const { chromium } = require("playwright");
const fs = require("fs");

const SITE_URL = "https://test.netlify.app/";
const SCREENSHOTS_DIR = "screenshots";

// Test data for the form
const formData = {
  name: "Ruth Maman",
  email: "r0548568696@gmail.com",
  phone: "054-8568696",
  company: "Jones",
  website: "https://www.jonesapp.com",
};

/**
 * Returns a resilient locator for a form field:
 * tries the visible label first (Playwright best practice),
 * and falls back to the input's "name" attribute if needed.
 */
function fieldLocator(page, label, nameAttr) {
  return page
    .getByLabel(label)
    .or(page.locator(`[name="${nameAttr}"]`))
    .first();
}

(async () => {
  const browser = await chromium.launch({ headless: false, slowMo: 500 }); // slowMo = ms delay between actions, so you can watch
  const page = await browser.newPage();

  try {
    // 1. Navigate to the site
    console.log(`Navigating to ${SITE_URL} ...`);
    await page.goto(SITE_URL, { waitUntil: "domcontentloaded" });

    // 2. Fill in the form fields
    console.log("Filling in the contact form...");
    await fieldLocator(page, "Name", "name").fill(formData.name);
    await fieldLocator(page, "Email", "email").fill(formData.email);
    await fieldLocator(page, "Phone", "phone").fill(formData.phone);
    await fieldLocator(page, "Company", "company").fill(formData.company);
    await fieldLocator(page, "Website", "website").fill(formData.website);

    // 3. Bonus: change "Number of Employees" from 1-10 to 51-500
    console.log("Changing Number of Employees to 51-500...");
    await fieldLocator(page, "Number of Employees", "employees").selectOption({
      label: "51-500",
    });

    // 4. Screenshot of the filled form, before clicking the button
    if (!fs.existsSync(SCREENSHOTS_DIR)) fs.mkdirSync(SCREENSHOTS_DIR);
    const beforePath = `${SCREENSHOTS_DIR}/form-before-submit.png`;
    await page.screenshot({ path: beforePath, fullPage: true });
    console.log(`Screenshot saved: ${beforePath}`);

    // 5. Click the "Request a call back" button
    console.log('Clicking "Request a call back"...');
    await page.getByRole("button", { name: "Request a call back" }).click();

    // 6. Verify we reached the Thank You page
    await page
      .getByText(/thank you/i)
      .first()
      .waitFor({ timeout: 15000 });
    console.log(`SUCCESS: Reached the Thank You page (${page.url()})`);

    // Extra: screenshot of the Thank You page as evidence
    const afterPath = `${SCREENSHOTS_DIR}/thank-you-page.png`;
    await page.screenshot({ path: afterPath, fullPage: true });
    console.log(`Screenshot saved: ${afterPath}`);
  } catch (error) {
    console.error("Automation failed:", error.message);
    // Keep a screenshot of the failure state for debugging
    await page.screenshot({
      path: `${SCREENSHOTS_DIR}/failure.png`,
      fullPage: true,
    });
    process.exitCode = 1;
  } finally {
    await browser.close();
  }
})();
