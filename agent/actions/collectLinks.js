export async function collectLinks(page) {
  console.log("\n🔗 Collecting navigation links");
  const baseOrigin = await page.evaluate(() => location.origin);

  const allLinks = await page.evaluate(() =>
    Array.from(document.querySelectorAll("a[href]")).map((a) => a.href)
  );

  console.log(`   ├─ Total <a> tags: ${allLinks.length}`);

  const sameDomain = allLinks.filter(
    (h) =>
      h.startsWith(baseOrigin) &&
      !h.includes("#") &&
      !h.startsWith("javascript")
  );

  console.log(`   ├─ Same-domain links: ${sameDomain.length}`);

  const unique = [...new Set(sameDomain)];
  console.log(`   └─ Unique links after filtering: ${unique.length}`);

  return unique;
}
