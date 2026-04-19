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
1. Build a system that shows options in the CLI & can take user input from those options.
2. While starting up the program check if **tasks.json** file exists in the directory, otherwise create the file & initiate a list of object that will be stored into that file.