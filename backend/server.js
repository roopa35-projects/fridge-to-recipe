import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import recipesRouter from "./routes/recipes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const USE_LIVE_API = process.env.USE_LIVE_API === "true";
console.log(`AI mode: ${USE_LIVE_API ? "LIVE (calls Claude API, costs money)" : "MOCK (no API calls, $0)"}`);

app.use("/api/recipes", recipesRouter);
app.get("/health", (req, res) => res.json({ status: "ok", mode: USE_LIVE_API ? "live" : "mock" }));

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
