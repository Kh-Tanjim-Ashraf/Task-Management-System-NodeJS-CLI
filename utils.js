// Import modules
const readLine = require("readline").promises;
const { stdin, stdout } = require("process");

// View program options into CLI
exports.programGreet = () => {
  console.log(`${"=".repeat(10)} TASK MANAGER ${"=".repeat(10)}`);
  console.log("1. Add Task");
  console.log("2. View Task");
  console.log("3. Search Task");
  console.log("4. Update Task Status");
  console.log("5. Delete Task");
  console.log("6. Exit");
  console.log(`${"=".repeat(34)}`);
};

// Create an interface object to take user input in CLI
exports.rl = readLine.createInterface({
    input: stdin,
    output: stdout
});