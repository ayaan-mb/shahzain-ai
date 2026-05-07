import { Router } from "express";
import OpenAI from "openai";
import { requireAuth } from "../middleware/auth.middleware";

const router = Router();
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

router.post("/stream", requireAuth, async (req, res) => {
  try {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      stream: true,
      messages: req.body.messages
    });

    for await (const part of stream) {
      const chunk = part.choices[0]?.delta?.content;
      if (chunk) res.write(`data: ${JSON.stringify({ token: chunk })}\n\n`);
    }
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    res.write(`data: ${JSON.stringify({ error: "Streaming failed", details: String(error) })}\n\n`);
    res.end();
  }
});

export default router;
