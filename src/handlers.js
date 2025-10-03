import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

// Inisialisasi AI dan model (sesuai kode asli Anda)
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

// Handler untuk generate teks
export const generateText = async (req, res) => {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({
            message: "prompt is required",
            data: null,
            success: false,
        });
    }

    try {
        const aiResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [{ parts: [{ text: prompt }] }],
        });

        res.status(200).json({
            success: true,
            data: aiResponse.text,
            message: "berhasil ditanggapi oleh google gemini flash",
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            data: null,
            message: error.message || "Ada masalah error di server",
        });
    }
};

// Handler untuk generate dari gambar
export const generateFromImage = async (req, res) => {
    try {
        const { prompt } = req.body;
        const imageBase64 = req.file.buffer.toString("base64");
        const aiResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    parts: [
                        { text: prompt },
                        { inlineData: { mimeType: req.file.mimetype, data: imageBase64 } },
                    ],
                },
            ],
        });
        res.status(200).json({
            success: true,
            data: aiResponse.text,
            message: "berhasil ditanggapi oleh google gemini flash",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Handler untuk generate dari dokumen
export const generateFromDocument = async (req, res) => {
    try {
        const { prompt } = req.body;
        const docBase64 = req.file.buffer.toString("base64");
        const aiResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    parts: [
                        { text: prompt || "Ringkas dokumen berikut" },
                        { inlineData: { mimeType: req.file.mimetype, data: docBase64 } },
                    ],
                },
            ],
        });
        res.status(200).json({
            success: true,
            data: aiResponse.text,
            message: "berhasil ditanggapi oleh google gemini flash",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Handler untuk generate dari audio
export const generateFromAudio = async (req, res) => {
    try {
        const { prompt } = req.body;
        const audioBase64 = req.file.buffer.toString("base64");
        const aiResponse = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
                {
                    parts: [
                        { text: prompt || "Transkrip audio berikut" },
                        { inlineData: { mimeType: req.file.mimetype, data: audioBase64 } },
                    ],
                },
            ],
        });
        res.status(200).json({
            success: true,
            data: aiResponse.text,
            message: "berhasil ditanggapi oleh google gemini flash",
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};