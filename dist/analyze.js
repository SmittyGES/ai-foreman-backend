"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const openai_1 = __importDefault(require("openai"));
const router = express_1.default.Router();
console.log("API KEY:", process.env.OPENAI_API_KEY);
const openai = new openai_1.default({
    apiKey: process.env.OPENAI_API_KEY,
});
router.post("/analyze", async (req, res) => {
    try {
        const prompt = req.body.prompt;
        if (!prompt)
            return res.status(400).json({ error: "No prompt provided" });
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        });
        res.json(completion);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});
exports.default = router;
