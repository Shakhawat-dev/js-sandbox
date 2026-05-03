const name = "Shakhawat";
const greetings = `Hello, ${name}! Welcome to JavaScript.`;

console.log(greetings); // Output: Hello, Shakhawat! Welcome to JavaScript.

const formateDate = (timestamp) => {
    const date = new Date(timestamp);

    return `${date.toLocaleDateString()} at ${date.toLocaleTimeString()}`;
}

const note = {
    title: 'Discuss Notes',
    timestamp: Date.now(),
};

console.log(`last edited: ${formateDate(note.timestamp)}`); // Output: last edited: 6/30/2024, 10:00:00 AM
