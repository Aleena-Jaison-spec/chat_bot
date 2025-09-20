const express = require("express");
const path = require("path");
const { askQuestion } = require("./api");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/ask", async (req, res) => {
  const { question } = req.body;
  const answer = await askQuestion(question);   // <-- uses Gemini now
  res.json({ answer });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:3000`));
