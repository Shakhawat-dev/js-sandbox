const notes = ['Meeting with team', 'Call with client', 'Dinner with family'];
notes.push('Workout session');
console.log(notes); // Output: ['Meeting with team', 'Call with client', 'Dinner with family', 'Workout session']

const newNote = [...notes, 'Read a book'];
console.log(newNote); // Output: ['Meeting with team', 'Call with client', 'Dinner with family', 'Workout session', 'Read a book']

const notesMap = notes.map((note) => note === 'Call with client' ? '📞 Call with client' : note);
console.log(notesMap); // Output: ['Meeting with team', '📞 Call with client', 'Dinner with family']