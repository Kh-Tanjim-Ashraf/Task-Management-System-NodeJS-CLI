const fs = require("fs").promises;

// Create the "tasks.json" file
const writeFile = async (fileName) => {
    await fs.open(fileName, 'w');
};

// Check if the "tasks.json" file exists; otherwise create the file before taking any user-input
exports.ensureTaskFile = async (filePath, fileName) => {
    try {
        await fs.access(filePath);
        console.log("File already exists");
    }
    catch (err) {
        await writeFile(fileName);
        console.log("File created successfully");
    }
};
