// Import prompt-sync
const input = require('prompt-sync')(); 

let taskNames = [];
let taskDurations = [];

// Flag variable
let contiueAdding = "yes";

while (contiueAdding === "yes") {
    let task = input("Enter task name: ");
    let duration = input("Enter duration: ");

    taskNames.push(task);
    taskDurations.push(duration);

    contiueAdding = input("Do you want to add another task? (yes/no): ");

}

console.table(taskNames);
console.table(taskDurations);



