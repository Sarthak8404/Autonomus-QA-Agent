export async function testForms(page) {
  console.log("📝 Testing form inputs");

  const inputs = page.locator("form input:visible");
  const inputCount = await inputs.count();

  if (inputCount === 0) {
    console.log("⚠️ No visible inputs to test");
    return { attempted: false, reason: "No visible inputs" };
  }

  for (let i = 0; i < inputCount; i++) {
    await inputs.nth(i).fill("test@example.com");
  }

  const submit = page.locator(
    "form button:visible, form input[type=submit]:visible"
  );

  if ((await submit.count()) === 0) {
    console.log("⚠️ No visible submit button");
    return { attempted: false, reason: "No submit button" };
  }

  const button = submit.first();
  const isDisabled = await button.isDisabled();

  if (isDisabled) {
    console.log("⚠️ Submit button is disabled");
    console.log("   ├─ Playwright check: element not enabled");
    console.log("   └─ Insight: Required selection missing");

    return { attempted: true, blocked: true, reason: "Submit disabled" };
  }

  try {
    console.log("📤 Submitting form");
    await button.click({ timeout: 3000 });
    console.log("✅ Form submitted");

    return { attempted: true, blocked: false };
  } catch (err) {
    console.log("❌ Playwright click failed");
    return {
      attempted: true,
      blocked: true,
      reason: err.message.split("\n")[0],
    };
  }
}
