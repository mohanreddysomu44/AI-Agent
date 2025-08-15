const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { Groq } = require("groq-sdk");


const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

const groq = new Groq({
  apiKey: ,
});

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  const messages = [
    {
      role: "system",
      content: "You are a helpful and intelligent AI assistant.",
    },
    { role: "user", content: userMessage },
  ];

  try {
    const completion = await groq.chat.completions.create({
      model: "llama3-8b-8192",
      messages,
    });

    const reply = completion.choices[0]?.message?.content || "No response";
    res.json({ reply });
  } catch (error) {
    console.error(
      "Groq error:",
      error.response?.data || error.message || error
    );
    res.status(500).json({ error: "Something went wrong with Groq API." });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
