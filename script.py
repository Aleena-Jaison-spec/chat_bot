# script.py
def answer_question(question):
    return f"Python says: You asked '{question}'"

if __name__ == "__main__":
    q = input("Enter your question: ")
    print(answer_question(q))
const { spawn } = require("child_process");

function askPython(question) {
  return new Promise((resolve, reject) => {
    const py = spawn("python", ["script.py"]);

    let output = "";

    py.stdout.on("data", (data) => {
      output += data.toString();
    });

    py.stderr.on("data", (data) => {
      console.error("Python error:", data.toString());
    });

    py.on("close", () => {
      resolve(output.trim());
    });

    // Send the question to Python stdin
    py.stdin.write(question + "\n");
    py.stdin.end();
  });
}

module.exports = { askPython };
