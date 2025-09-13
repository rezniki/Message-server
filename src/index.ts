import express from "express";
import cors from "cors";
import { initDb, db } from "./db";
import { validateMessage, hasErrors } from "./validation";
import type { MessagePayload } from "./types";

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.use(cors({ origin: "http://localhost:5173" })); // dev-UI
app.use(express.json());

app.get("/", (_, res) => res.send("Server is running!"));

app.post("/api/messages", async (req, res) => {
  const payload = req.body as MessagePayload;

  const errors = validateMessage(payload);
  if (hasErrors(errors)) {
    return res.status(400).json({ errors });
  }

  try {
    const result = await db!.run(
      "INSERT INTO messages (name, phone, message) VALUES (?, ?, ?)",
      [payload.name.trim(), payload.phone.trim(), payload.message.trim()]
    );
    return res.status(201).json({ id: result.lastID });
  } catch (e) {
    console.error("DB error:", e);
    return res.status(500).json({ error: "Внутренняя ошибка сервера" });
  }
});

app.get("/api/health", (_, res) => res.json({ ok: true }));

app.listen(PORT, async () => {
  await initDb();
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
});
