import express from "express";
import { askQuestion } from "../services/chain.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const answer = await askQuestion(question);

    res.json({ answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to get answer" });
  }
});

export default router;