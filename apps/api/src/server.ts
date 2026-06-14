import cors from "cors";
import express from "express";
import helmet from "helmet";
import { ZodError } from "zod";
import { env } from "./config/env.js";
import { healthRouter } from "./routes/health.js";
import { patientsRouter } from "./routes/patients.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.WEB_ORIGIN }));
app.use(express.json());

app.use("/health", healthRouter);
app.use("/patients", patientsRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if (error instanceof ZodError) {
    res.status(400).json({ message: "Invalid request", issues: error.issues });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(env.PORT, () => {
  console.log(`API running on http://localhost:${env.PORT}`);
});
