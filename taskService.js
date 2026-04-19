const fs = require("fs").promises;
const { programGreet, rl, titleValidation, priorityValidation, dueDateValidation } = require("./utils");

// const newItem = {"a":1, "b":2};

// User input function for adding a new task
const addTaskUserInput = async (id) => {
    const title = await titleValidation(rl);
    const desc = await rl.question("Enter Description: ");
    const priority = await priorityValidation(rl);
    const dueDate = await dueDateValidation(rl);

    const data = {
        "id": id, 
        "title": title, 
        "description": desc,
        "priority": priority,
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
        console.log("This task already exists!");
    } else {
        parsedData.push(newItem);
        // Write the data back to the file
        await fs.writeFile(filePath, JSON.stringify(parsedData));
    }

    // Back to program's main menu
    programGreet();
    mainMenu();
};