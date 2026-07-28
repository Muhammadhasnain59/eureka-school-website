import express, { Express } from "express";
import cors from "cors";
import helmet from "helmet";
import admissionsRouter from "./routes/admissions.route";
import contactRouter from "./routes/contact.route";
import catalogRouter from "./routes/catalog.route";
import { errorHandler } from "./middleware/errorHandler";

const app: Express = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: false,
  })
);
app.use(express.json({ limit: "10kb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/admissions", admissionsRouter);
app.use("/contact", contactRouter);
app.use("/catalog", catalogRouter);

// Must be the LAST app.use() call.
app.use(errorHandler);

export default app;
