import express from "express";
import multer from "multer";
import * as handlers from "./handlers.js";

const router = express.Router();
const upload = multer();

// Menghubungkan path ke handler yang sesuai
router.post("/generate-text", handlers.generateText);
router.post(
  "/generate-from-image",
  upload.single("image"),
  handlers.generateFromImage
);
router.post(
  "/generate-from-document",
  upload.single("document"),
  handlers.generateFromDocument
);
router.post(
  "/generate-from-audio",
  upload.single("audio"),
  handlers.generateFromAudio
);

export default router;
