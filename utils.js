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
                continue; // Return back to the while-loop's condition evaluation if the title is empty, since it's true, it'll ask the for title as user-input continuously till the title is not empty.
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


// Task Status Validation
exports.statusValidation = async (rl) => {
    try {
        const status_options = ["pending", "in progress", "completed"];
        
        while (true) {
            const status = (await rl.question("Enter Task Status (Pending/In Progress)/Completed): ")).trim().toLowerCase();
            // Catch the input which are not valid, so that the loop can return back to condition evaluation so that it can ask the user again to input a valid status string. 
            if (!status_options.includes(status)) {
                console.log("Invalid status! Please insert Pending/In Progress/Completed");
                continue; 
            }
            // Make the task-status-string capitalize; especially for the "in progress" status.
            const statusCapitalize = status.split(" ")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
            return statusCapitalize;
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


exports.taskStatusValidator = async (rl) => {
    try {
        // Display options for modifying task status
        console.log("Select from the following task status:");
        console.log("1. Pending");
        console.log("2. In Progress");
        console.log("3. Completed");

        while (true) {
            const option = (await rl.question("Enter number (1-3): ")).trim();
            const valid_options = {1: "Pending", 2: "In Progress", 3: "Completed"};
            // Keep sending the loop back for condition evaluation, so that the loop continuously prompt the user for a valid input
            // Check among the keys of 'valid_options' dict 
            if (!(option in valid_options)) {
                console.log("Invalid input! Please select from 1-3");
                continue;
            }
            return valid_options[option];
        }
    }
    catch (err) {
        console.log(err);
    }
};