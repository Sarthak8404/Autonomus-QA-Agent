export async function observePage(page) {
  return {
    title: await page.title(),
    url: page.url(),
    forms: await page.locator("form").count(),
    visibleInputs: await page.locator("form input:visible").count(),
    links: await page.locator("a[href]:visible").count(),
  };
}
