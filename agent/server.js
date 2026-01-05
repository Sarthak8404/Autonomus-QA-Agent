import express from "express";
import cors from "cors";
import { runAgent } from "./index.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/logs", express.static("logs"));

app.post("/start-agent", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).send("URL required");

  runAgent(url);
  res.json({ status: "Agent started" });
});

app.listen(3000, () =>
  console.log("Agent server running on http://localhost:3000")
);
if (process.argv[2]) {
  runAgent(process.argv[2]);
}
