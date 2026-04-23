# Task-Management-System-NodeJS-CLI

This app will take user input through command-line interface. The data will be stored/loaded into the a JSON file (tasks.json).

### Project Requirement

1. Add New Task
2. Prevent Duplicate Task to Insert
3. View All Tasks
4. Save Tasks to File
5. Load Tasks on Startup
6. Delete an exisiting Task
7. Update Task Status
8. Search Task (Tricky Filtering)

### Project Development Flow

1. ☑ Build a system that shows options in the CLI & can take user input from those options.
2. ☑ While starting up the program check if **tasks.json** file exists in the directory, otherwise create the file. <br/>
   2.1 ☑ Create the json file with the square-brackets in it, so that, when trying to create a new task, after parsing the json file, an empty list gets ready to be used for modification & written back to the json file. Instead of using the `fs.open()` method, this time I used the `fs.writeFile()` method.
3. ☑ Before adding a new task into a json file, the correct approch is:
   > Read -> Parse Json -> Modify -> Write
   > <br/>
   > <small>NB: Even if the parsed json file is empty, first load the file data in an array, then push the new data at the end of the list, finally write the modified data into the **tasks.json** file.</small>
4. ☑ The `addTask()` method is statically appending new data into the JSON file.
5. ☑ Prompt the user to input a new task data in the following format:
   > Title -> Description -> Priority -> Due Date
6. ☑ Input validations applied: Title, Priority, Due Date (Partial)
7. ☑ Prevent Duplicate Tasks if: Same Title AND Same Due Date already exists.
8. ☑ View all tasks with proper numbering, formatted output. <br/>
   8.1 ☑ Later, grouped tasks by Priority (High → Medium → Low).
9. ☑ Delete a task by using ID. Before deletion, prompt user for confirmation.
10. ☑ Udate task status. A task will have any one of the status: Pending, In Progress, Completed <br/>
    10.1 ☑ Previously, there was no task-status field in task object. Thus, I took necessary steps to include this field. <br/>
    10.1.1 ☑ Add a task-status-input field in the `addTask()` function, including status-input-validator `statusValidation()` function. Now while adding a new task items, a user must insert status to successfully add a new task. <br/>
    10.1.2 ☑ Instead of showing priority & task info in the same line, show task status.

    > Old: [101] Fix Login Bug | Medium | Due: 2026-04-15
    > <br/>
    > New: [101] Fix Login Bug | pending | Due: 2026-04-15

    10.1.3 ☑ Use the spilt-map-join technique to return title-formatted value as status-string back to `addTask()` function as task-status-input. <br/>
    10.2. ☑ Search task by ID (_similar to deletion method_), show the task-detail in the terminal. Finally, prompt the user to change task status from the showed options (Impleted task-status-option-validator function. So that the user will have the option to choose from only the valid input for that task-status).
