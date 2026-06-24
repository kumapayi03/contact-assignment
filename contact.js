"use strict";

const contacts = [
    "1|Scott|scott@murach.com|1-559-555-5555",
    "2|Joel|joel@murach.com|1-409-555-5555",
    "3|Mike|mike@murach.com|1-363-555-5555"
];

const menuString = "COMMAND MENU\n" +
    "list - List all contacts\n" +
    "get # - Get contact with the specified number\n" +
    "exit - Exit program\n" +
    'press "close" and enter one of the commands listed above';

alert(menuString);

let command = prompt("Enter a command:");

while (command !== "exit" && command !== null) {
    if (command === "list") {
        let result = "";
        for (let contact of contacts) {
            let parts = contact.split("|");
            result += parts[0] + " - " + parts[1] + " - " + parts[2] + " - " + parts[3] + "\n";
        }
        alert(result);
    } else if (command.startsWith("get")) {
        let num = command.split(" ")[1];
        let found = false;
        for (let contact of contacts) {
            let parts = contact.split("|");
            if (parts[0] === num) {
                alert("Name: " + parts[1] + "\nEmail: " + parts[2] + "\nPhone: " + parts[3]);
                found = true;
            }
        }
        if (!found) {
            alert("Contact " + num + " not found.");
        }
    } else {
        alert("Invalid command. Please try again.");
    }
    command = prompt("Enter a command:");
}