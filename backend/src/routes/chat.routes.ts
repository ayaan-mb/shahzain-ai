import { Router, Request, Response } from "express";
import OpenAI from "openai";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();

router.post("/stream", requireAuth, async (req: Request, res: Response) => {
  const apiKey = process.env.OPENAI_API_KEY;
  const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];

  if (!apiKey) {
    res.status(500).json({ error: "OPENAI_API_KEY is not configured" });
    return;
  }

  if (messages.length === 0) {
    res.status(400).json({ error: "messages array is required" });
    return;
  }

  const client = new OpenAI({ apiKey });

  try {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      stream: true,
      messages
    });

    for await (const part of stream) {
      const chunk = part.choices[0]?.delta?.content;
      if (chunk) {
        res.write(`data: ${JSON.stringify({ token: chunk })}\n\n`);
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ error: "Streaming failed", details: String(error) })}\n\n`);
    res.end();
  }
});

export default router;
