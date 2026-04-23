const fs = require("fs").promises;
const { programGreet, rl, titleValidation, priorityValidation, statusValidation, dueDateValidation } = require("./utils");


// User input function for adding a new task
const addTaskUserInput = async (id) => {
    const title = await titleValidation(rl);
    const desc = await rl.question("Enter Description: ");
    const priority = await priorityValidation(rl);
    const status = await statusValidation(rl);
    const dueDate = await dueDateValidation(rl);

    const data = {
        "id": id, 
        "title": title, 
        "description": desc,
        "priority": priority,
        "status": status,
        "dueDate": dueDate
    };
    console.log('\n');
    console.log(data);
    console.log('\n');
    return data;
};

// Add new task
exports.addTask = async (filePath, mainMenu) => {
    let newItem = {};
    // Read the file
    const data = await fs.readFile(filePath, 'utf-8');
    // Parsed the json data
    const parsedData = JSON.parse(data);
    // Modify the data
    // If the JSON-parsed array is empty then automatically add 1 as the new task ID
    if (parsedData.length < 1) {
        // console.log("Array is empty!");
        newItem = await addTaskUserInput(id=1);
    } else {
        // console.log("Array is not empty!");
        // console.log("JSON array length: ", parsedData.length);
        newItem = await addTaskUserInput(id=parsedData.length+1);
    }

    // Check if duplicate value is trying to be inserted based on title & due date 
    if (
        parsedData.some(item => item.title === newItem.title) 
        && parsedData.some(item => item.dueDate === newItem.dueDate)
    ) {
        console.log("Task with same title and due date already exists.");
    } else {
        parsedData.push(newItem);
        // Write the data back to the file
        await fs.writeFile(filePath, JSON.stringify(parsedData));
    }

    // Back to program's main menu
    programGreet();
    mainMenu();
};


// Yield tasks in the terminal
const yieldTasksToTerminal = (itemsArray, priority) => {
    console.log(`${priority.toUpperCase()} PRIORITY`);
    
    // Step-1: Sort tasks of the given priority
    const tasks = itemsArray.filter(items => items.priority.toLowerCase() === priority);
    // Step-2: If such tasks exists of that priority then yield each task by iteratiion; otherwise yield "No task found!"
    if (tasks.length > 0) {
        for (let i=0; i<tasks.length; i++) {
            // console.log(i+1, '.', tasks[i]);
            console.log(`${i+1}. [${tasks[i].id}] ${tasks[i].title} | ${tasks[i].status} | Due: ${tasks[i].dueDate}`);
        }
    } 
    else {
        console.log(`No ${priority} priority task found!`);
    }
};

// View All The Tasks
exports.viewTasks = async (filePath, mainMenu) => {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        const taskItems = JSON.parse(data);

        const priorities = ['low', 'medium', 'high'];

        for (p of priorities) {
            // Iterate the yielding function to yield tasks grouped by priority (High -> Medium -> Low)
            yieldTasksToTerminal(taskItems, p);
        }

        // Back to program's main menu
        programGreet();
        mainMenu();
    }
    catch (err) {
        console.error(err);
    }
};


// Delete task by ID
exports.deleteTask = async (filePath, mainMenu) => {
    try {
        const taskId = (await rl.question("Enter Task ID: ")).trim();
        
        // Delete Confirmation
        const confirmation = (await rl.question("Are you sure? (y/n): ")).trim().toLowerCase();
        
        if (confirmation === 'yes' || confirmation === 'y') {
            const data = await fs.readFile(filePath, 'utf-8');
            const taskItems = JSON.parse(data);

            // Delete the task from the list
            const filteredItems = taskItems.filter(item => {
                if (item.id == taskId.trim()) {
                    console.log("Task deleted successfully!");
                    return false;
                }
                return true;
            });

            if (taskItems.length == filteredItems.length) {
                console.log(`No task found with id: ${taskId}`);
            }

            // Write the newly modified list into the JSON file
            await fs.writeFile(filePath, JSON.stringify(filteredItems));
        }
        else {
            console.log("Task delete cancelled!");
        }

        // Back to program's main menu
        programGreet();
        mainMenu();
    }
    catch (err) {
        console.log(err);
    }
};


// Update Task Status
exports.updateTaskStatus = async (filePath, mainMenu) => {
    try {
        // Prompt user for task-id
        const taskId = (await rl.question("Enter Task Id: ")).trim();
        
        // Read the JSON file
        const data = await fs.readFile(filePath, 'utf-8');
        const parsedData = JSON.parse(data);

        console.log("taskId: ", taskId);
        console.log("parsedData: ", parsedData);

        // Back to program's main menu
        programGreet();
        mainMenu();
    }
    catch (err) {
        console.log(err);
    }
};