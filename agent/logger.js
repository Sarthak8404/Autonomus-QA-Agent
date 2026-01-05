import fs from "fs";
import path from "path";

const LOG_DIR = "./logs";
const LOG_FILE = path.join(LOG_DIR, "session.json");

export function initLogs() {
  if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
  }
  fs.writeFileSync(LOG_FILE, JSON.stringify([], null, 2));
}

export function logStep(step) {
  const logs = JSON.parse(fs.readFileSync(LOG_FILE, "utf-8"));
  logs.push(step);
  fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
}
