const express = require("express");
const cors = require("cors");

const wasteRoutes = require("./src/routes/waste");
const dashboardRoutes = require("./src/routes/dashboard");
const agentsRoutes = require("./src/routes/agents");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "ewaste-ai-backend", time: new Date().toISOString() });
});

app.use("/api/waste", wasteRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/agents", agentsRoutes);

app.use((req, res) => res.status(404).json({ error: "Route not found" }));

app.listen(PORT, () => {
  console.log(`\u267b\ufe0f  E-Waste AI backend running on http://localhost:${PORT}`);
});
