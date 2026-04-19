const fs = require("fs").promises;

const newItem = {"a":1, "b":2};

// Add new task
exports.addTask = async (filePath) => {
    // Read the file
    const data = await fs.readFile(filePath, 'utf-8');
    // Parsed the json data
    const parsedData = JSON.parse(data);
    // Modify the data
    parsedData.push(newItem);
    // Write the data back to the file
    await fs.writeFile(filePath, JSON.stringify(parsedData));

    // for (d of parsedData) {
    //     console.log(`File data: ${JSON.stringify(d)}`);
    // }
    // console.log(`Data Type: ${typeof(parsedData)}`);
};