const { askQuestion } = require("./api");

async function startBot() {
  console.log("🤖 Study Bot is ready! Type your question (or 'exit' to quit):");
  
  process.stdin.on("data", async (data) => {
    const input = data.toString().trim();
    if (input.toLowerCase() === "exit") {
      console.log("👋 Goodbye!");
      process.exit();
    }
    const answer = await askQuestion(input);
    console.log("📘 Bot:", answer);
  });
}

startBot();

