import { Router } from "express";
import jwt from "jsonwebtoken";
const router = Router();
router.post("/login", (req, res) => {
  const token = jwt.sign({ email: req.body.email }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  res.json({ token, user: { email: req.body.email } });
});
export default router;
