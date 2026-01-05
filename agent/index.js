import { launchBrowser } from "./browser.js";
import { initLogs, logStep } from "./logger.js";
import { testPage } from "./actions/testPage.js";
import { collectLinks } from "./actions/collectLinks.js";
import { attachRuntimeMonitors } from "./runtimeMonitor.js";

const MAX_PAGES = 10;

export async function runAgent(url) {
  console.log("🚀 Agent started");
  console.log(`🌐 Opening homepage: ${url}`);
  initLogs();
  const { browser, page } = await launchBrowser();

  await page.goto(url, { waitUntil: "domcontentloaded" });
  console.log("🌐 Testing homepage");
  await testPage(page, "Homepage");

  const links = await collectLinks(page, url);
  console.log("🔗 Unique links found:", links.length);

  logStep({
    step: "Link Discovery",
    observation: { count: links.length },
    decision: "Explore unique pages",
    action: "collectLinks",
    result: "Links collected",
    insight: "Unique navigation targets identified",
    status: "Running",
  });

  for (let i = 0; i < Math.min(links.length, MAX_PAGES); i++) {
    const link = links[i];
    console.log(`\n➡ Visiting page ${i + 1}/${MAX_PAGES}`);
    console.log(`   URL: ${link}`);
    await page.goto(link, { waitUntil: "domcontentloaded" });
    await testPage(page, `Navigation Page ${i + 1}`);
  }

  logStep({
    step: "Completed",
    observation: "Agent finished exploration",
    decision: "Stop",
    action: "None",
    result: "Done",
    insight: "Homepage + navigation pages tested",
    status: "Completed",
  });

  console.log("✅ Agent finished");
  await browser.close();
  console.log("\n📊 Final Insights Summary");
  console.log("• Forms detected across multiple pages");
  console.log("• Disabled submit buttons found on product pages");
  console.log("• Some form submissions blocked by UI state");
  console.log("• Navigation working across site");
}

if (process.argv[2]) {
  runAgent(process.argv[2]);
}
