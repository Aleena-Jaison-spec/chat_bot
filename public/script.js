const chatDiv = document.getElementById("chat");
const input = document.getElementById("input");
const send = document.getElementById("send");

function appendMessage(sender, text) {
  const p = document.createElement("p");
  p.className = sender;
  p.innerText = `${sender}: ${text}`;
  chatDiv.appendChild(p);
  chatDiv.scrollTop = chatDiv.scrollHeight;
}

send.addEventListener("click", async () => {
  const question = input.value;
  if (!question) return;
  appendMessage("You", question);
  input.value = "";

  const res = await fetch("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });
  const data = await res.json();
  appendMessage("Bot", data.answer);
});

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") send.click();
});
