const { stdin } = require("process");
const readLine = require("readline").promises;

// View program options into CLI
console.log(`${'='.repeat(10)} TASK MANAGER ${'='.repeat(10)}`);
console.log("1. Add Task");
console.log("2. View Task");
console.log("3. Search Task");
console.log("4. Update Task Status");
console.log("5. Delete Task");
console.log("6. Exit");
console.log(`${'='.repeat(34)}`);

// Create an interface onject in CLI to take user input
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Create an async-await to take user-input
const userInput = async () => {
    try {
        const option = await rl.question("Enter your choice: ");
        switch (parseInt(option)) {
            case 1:
                console.log("1. Add task func");
                userInput();
                break;
            case 2:
                console.log("2. View task func");
                userInput();
                break;
            case 3:
                console.log("3. Search task func");
                userInput();
                break;
            case 4:
                console.log("4. Update task func");
                userInput();
                break;
            case 5:
                console.log("5. Delete task func");
                userInput();
                break;
            case 6:
                console.log("6. Exit func");
                rl.close();
                break;
            default:
                console.error("Invalid input");
                userInput();
        }
    }
    catch (err) {
        console.log(err);
    }
}

userInput();

// console.log("Enter your choice: ");
