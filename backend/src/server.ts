import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Prompt } from "./prompt";
import { generate } from "./gemini";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

// ===== Types =====
type Tone = "adventure" | "mystery" | "comedy" | "fantasy";

interface GenerateRequestBody {
  judul: string;
  tone?: Tone | string;
  targetWords?: number;
}

interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}

// ===== Utils =====
const createResponse = <T>(
  success: boolean,
  data?: T,
  error?: string
): ApiResponse<T> => ({
  success,
  data,
  error,
  timestamp: new Date().toISOString(),
});

const isValidTone = (t: unknown): t is Tone =>
  typeof t === "string" &&
  ["adventure", "mystery", "comedy", "fantasy"].includes(t);

app.use(
  cors({
    origin: ["http://localhost:5173"],
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

app.post(
  "/api/generate",
  async (
    req: Request<unknown, unknown, GenerateRequestBody>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const { judul, tone, targetWords = 500 } = req.body;

      if (!judul || typeof judul !== "string" || judul.trim().length === 0) {
        return res
          .status(400)
          .json(createResponse(false, undefined, "Judul is required"));
      }
      if (tone && !(isValidTone(tone) || typeof tone === "string")) {
        return res
          .status(400)
          .json(createResponse(false, undefined, "Invalid tone"));
      }
      if (
        targetWords !== undefined &&
        (!Number.isFinite(targetWords) || targetWords <= 0)
      ) {
        return res
          .status(400)
          .json(
            createResponse(
              false,
              undefined,
              "targetWords must be a positive number"
            )
          );
      }

      const prompt = Prompt({
        judul,
        tone: (isValidTone(tone) ? tone : tone) as string | undefined,
        targetWords,
      });

      const text = await generate(prompt);
      return res.json(createResponse(true, { text }));
    } catch (err) {
      next(err);
    }
  }
);

app.use((req: Request, res: Response) => {
  res.status(404).json(createResponse(false, undefined, "Endpoint not found"));
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  const message = err instanceof Error ? err.message : "Internal server error";
  console.error("Unhandled error:", message);
  res.status(500).json(createResponse(false, undefined, message));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
