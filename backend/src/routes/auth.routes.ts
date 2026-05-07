import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";

const router = Router();

router.post("/login", (req: Request, res: Response) => {
  const email = typeof req.body?.email === "string" ? req.body.email : "guest@shahzain.ai";
  const token = jwt.sign({ email }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  res.json({ token, user: { email } });
});

export default router;
