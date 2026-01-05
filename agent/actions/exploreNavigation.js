export async function exploreNavigation(page) {
  const links = page.locator("a:visible");

  const count = await links.count();
  console.log("🔗 Visible links found:", count);

  if (count === 0) return;

  // Click second or third link to avoid logo/home
  const indexToClick = count > 2 ? 2 : 0;

  const linkText = await links.nth(indexToClick).innerText();
  console.log("➡ Clicking link:", linkText);

  await links.nth(indexToClick).click({ timeout: 5000 });
  await page.waitForLoadState("domcontentloaded");

  console.log("📄 New page:", await page.title());
}
