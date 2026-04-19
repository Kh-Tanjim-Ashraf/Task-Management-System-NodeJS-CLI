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


// Task Title Validation
exports.titleValidation = async (rl) => {
    try {
        while (true) {
            const title = await rl.question("Enter Title: ");
            if (title.trim().length < 1) {
                console.error("Title cannot be empty");
                continue; // Return back to the while-loop's condition evaluation if the title is empty, since it's true, it'll ask the user-input for title continuously till the title is not empty.
            }
            return title;
        }
    }
    catch (err) {
        console.log(err);
    }
};


// Task Priority Validation
exports.priorityValidation = async (rl) => {
    try {
        const priorities = ['low', 'medium', 'high'];
        
        while (true) {
            const priority = await rl.question("Enter Priority (Low/Medium/High): ");

            if (!priorities.includes(priority.trim().toLowerCase())) {
                console.error("Priority must be valid (Low/Medium/High only)");
                continue; // Same logic as above function titleValidation()
            }
            return priority;
        }
    }
    catch (err) {
        console.log(err);
    }
};


// Task Due Date Validation
exports.dueDateValidation = async (rl) => {
    try {
        while (true) {
            const dueDate = await rl.question("Enter Due Date (YYYY-MM-DD): ");

            // Step 1: strict format check (YYYY-MM-DD)
            if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate.trim())) {
                console.log("Due date must be in valid format (YYYY-MM-DD)");
                continue;
            }

            return dueDate;
        }
    }
    catch (err) {
        console.log(err);
    }
};