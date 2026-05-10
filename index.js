require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Groq = require('groq-sdk');

const app = express();
app.use(cors());
app.use(express.json());

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        console.log("📩 Pesan masuk:", message);

        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "Namamu Mrleo Assistant, Mentor belajar yang cerdas." },
                { role: "user", content: message }
            ],
            model: "llama-3.1-8b-instant",
        });

        res.json({ reply: completion.choices[0]?.message?.content || "" });
        console.log("✅ Mrleo Assistant Berhasil Menjawab!");
    } catch (error) {
        console.error("❌ Error:", error.message);
        res.status(500).json({ reply: "Aduh, error: " + error.message });
    }
});

const server = app.listen(3000, '0.0.0.0', () => {
    console.log('====================================');
    console.log('🚀 MRLEO ASSISTANT STABIL: SERVER TETAP NYALA');
    console.log('📢 Menunggu pesan di http://localhost:3000');
    console.log('====================================');
});

setInterval(() => {}, 1000 * 60 * 60);