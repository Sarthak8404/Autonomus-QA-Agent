import { logStep } from "./logger.js";

export function attachRuntimeMonitors(page) {
  // 🔴 JavaScript runtime errors
  page.on("pageerror", (error) => {
    console.log("⚠️ JavaScript runtime error detected");
    console.log("   └─", error.message);

    logStep({
      step: "JS Error",
      observation: error.message,
      decision: "Observe runtime failure",
      action: "None",
      result: "Client-side exception",
      insight: "JavaScript error may break page functionality",
      status: "Warning",
    });
  });

  // 🔴 Network failures (API / asset errors)
  page.on("response", (response) => {
    const status = response.status();
    if (status >= 400) {
      console.log("⚠️ Network issue detected");
      console.log(`   ├─ Status: ${status}`);
      console.log(`   └─ URL: ${response.url()}`);

      logStep({
        step: "Network Error",
        observation: response.url(),
        decision: "Observe network response",
        action: "None",
        result: `HTTP ${status}`,
        insight: "Network request failed or unstable",
        status: "Warning",
      });
    }
  });
}
