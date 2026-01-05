import { observePage } from "../observer.js";
import { testForms } from "./testForms.js";
import { logStep } from "../logger.js";

export async function testPage(page, label = "Page") {
  console.log(`\n🔍 Testing page: ${label}`);

  const observation = await observePage(page);

  console.log(`   ├─ Title: ${observation.title}`);
  console.log(`   ├─ Forms found: ${observation.forms}`);
  console.log(`   ├─ Visible inputs: ${observation.visibleInputs}`);
  console.log(`   └─ Links found: ${observation.links}`);

  let formResult = null;

  if (observation.visibleInputs > 0) {
    formResult = await testForms(page);
  }

  logStep({
    step: label,
    observation,
    decision: formResult ? "Test form" : "Skip form",
    action: formResult ? "testForms" : "none",
    result: formResult
      ? formResult.blocked
        ? "Submit blocked"
        : "Submit attempted"
      : "No form interaction",
    insight: formResult?.reason || "Page evaluated",
    status: "Running",
  });

  return observation;
}
