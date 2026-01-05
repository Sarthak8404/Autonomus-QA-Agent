# Semi-Autonomous Web QA Agent

This project implements a semi-autonomous web interaction agent that explores a real website and evaluates it based on what it observes at runtime.

Note - Frontend is Just added for better UI. Its not necessary to implement that. The main logic starts from index.js in agent folder.

The agent does not follow hard-coded test scripts. Instead, it reacts to the current browser state and makes decisions while running.

---

## Agent Workflow

1. **Session Initialization**

   - A new session starts with a clean log file.
   - All observations and decisions are written step-by-step during execution.

2. **Browser Launch**

   - The agent launches a real Chromium browser using Playwright.
   - A single page is used for the full exploration to keep context consistent.

3. **Homepage Evaluation**

   - The agent opens the provided URL.
   - It observes the page title, URL, number of forms, visible inputs, and links.
   - Based on visibility, it decides whether a form interaction is possible.

4. **Form Interaction Logic**

   - The agent fills only visible input fields.
   - It checks whether a submit button exists and whether it is enabled.
   - If the submit button is disabled, the agent logs this as a UI state issue instead of forcing interaction.
   - If submission is possible, it attempts submission and records the outcome.

5. **Navigation Discovery**

   - All anchor links on the page are collected dynamically.
   - Links are filtered to same-domain, non-anchor, non-JavaScript URLs.
   - Duplicate links and the current page are removed.

6. **Page-by-Page Exploration**

   - Each unique navigation target is visited one by one.
   - The same observation and decision process is repeated for every page.
   - Each page is evaluated independently based on its current DOM state.

7. **Runtime Monitoring**

   - The agent listens for JavaScript runtime errors.
   - Network responses with error status codes are detected.
   - These issues are logged as warnings without stopping execution.

8. **Explainable Logging**

   - Every step is recorded using a structured format:
     - Observation
     - Decision
     - Action
     - Result
     - Insight
   - Logs are streamed live to the frontend.

9. **Completion**
   - After visiting the configured number of pages, the agent stops.
   - A final summary is printed describing the overall behavior observed during exploration.

---

## Design Philosophy

- Failures are treated as **signals**, not crashes.
- Decisions are made at runtime using page state.
- The agent prioritizes explanation over test pass/fail results.
- Exploration is controlled to avoid infinite crawling.
