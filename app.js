const { stdin } = require("process");
const readLine = require("readline").promises;
const path = require("path");
const { ensureTaskFile } = require("./utils");
const { addTask } = require("./taskService");

const FILE_NAME = "tasks.json";
const TASK_FILE_PATH = path.join(__dirname, FILE_NAME);

// View program options into CLI
console.log(`${'='.repeat(10)} TASK MANAGER ${'='.repeat(10)}`);
console.log("1. Add Task");
console.log("2. View Task");
console.log("3. Search Task");
console.log("4. Update Task Status");
console.log("5. Delete Task");
console.log("6. Exit");
console.log(`${'='.repeat(34)}`);

// Create an interface object in CLI to take user input
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Create an async-await to take user-input
const userInput = async (checked=false) => {
    try {
        // Use this condition so that the program doesn't always execute the check-file-existence function while the program is running.
        // Check if the "tasks.json" file exists; otherwise create the file before taking any user-input
        if (!checked) await ensureTaskFile(TASK_FILE_PATH, FILE_NAME);

        const option = await rl.question("Enter your choice: ");
        switch (parseInt(option)) {
            case 1:
                console.log("1. Add task func");
                await addTask(TASK_FILE_PATH);
                userInput(checked=true);
                break;
            case 2:
                console.log("2. View task func");
                userInput(checked=true);
                break;
            case 3:
                console.log("3. Search task func");
                userInput(checked=true);
                break;
            case 4:
                console.log("4. Update task func");
                userInput(checked=true);
                break;
            case 5:
                console.log("5. Delete task func");
                userInput(checked=true);
                break;
            case 6:
                console.log("6. Exit func");
                rl.close();
                break;
            default:
                console.error("Invalid input");
                userInput(checked=true);
        }
    }
    catch (err) {
        console.log(err);
    }
}

userInput();