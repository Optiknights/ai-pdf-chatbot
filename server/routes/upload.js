import express from "express";
import multer from "multer";
import { processPdf } from "../services/pdfLoader.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    await processPdf(req.file.path);

    res.json({ message: "PDF uploaded and processed successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to process PDF" });
  }
});

export default router;