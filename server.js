// server.js
import express from "express";

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.static(".")); // serves index.html from same folder

app.post("/api/caption", async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return res.status(400).json({ error: "Missing OPENAI_API_KEY env var" });

    const { model, input, temperature } = req.body;

    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model || "gpt-5",
        input,
        temperature: typeof temperature === "number" ? temperature : 0.8,
      }),
    });

    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: String(e) });
  }
});

app.listen(8787, () => console.log("Meme Forge server running on http://localhost:8787"));
