
  require("dotenv").config();
const axios = require("axios");

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

async function askQuestion(question) {
  const modelsToTry = ["gemini", "openrouter-1"]; // fallback order

  for (const model of modelsToTry) {
    try {
      const response = await axios.post(
        "https://openrouter.ai/api/v1/completions",
        {
          model: model,
          prompt: question,
          max_tokens: 300
        },
        {
          headers: {
            "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
            "Content-Type": "application/json"
          }
        }
      );

      // Return the first successful response
      return response.data.choices[0].text;

    } catch (err) {
      // If 401 or other error, log and try next model
      console.error(`❌ ${model} request failed: ${err.message}`);
      if (err.response && err.response.status === 401) {
        console.error("⚠️ API key may be invalid or model access restricted.");
      }
    }
  }

  return "❌ All models failed. Check your API key or model access.";
}

module.exports = { askQuestion };
