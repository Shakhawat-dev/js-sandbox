const number = 5;

let message;

if (number % 2 === 0) {
    message = "Even Number";
} else {
    message = "Odd Number";
}

console.log(message); // Output: Odd Number

const numberMessageTernary = number % 2 === 0 ? "Even Number" : "Odd Number";

console.log(numberMessageTernary); // Output: Odd Number

const note = {
    title: 'Daily Meeting',
    content: 'Discuss project updates and next steps.',
    timeStamp: Date.now(),
    isPinned: false,
}

const noteSummary = `
Title: ${note.title},
Status: ${note.isPinned ? '📌 Pinned Note' : '📝 Regular Note'},
Last Edited: ${new Date(note.timeStamp).toLocaleString()}
`;

console.log(noteSummary);

console.log(true && "This will be printed"); // Output: This will be printed
console.log(false && "This will not be printed"); // Output: false