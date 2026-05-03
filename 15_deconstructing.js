const user = {
    name: 'John Doe',
    address: {
        city: 'Dhaka',
        country: 'Bangladesh',
    },
    hobbies: ['Reading', 'Traveling', 'Cooking'],
};

const {
    name,
    address: { city, country },
    hobbies: [firstHobby, ...otherHobbies],
} = user;

console.log(name); // Output: John Doe
console.log(city); // Output: Dhaka
console.log(country); // Output: Bangladesh
console.log(firstHobby); // Output: Reading
console.log(otherHobbies); // Output: ['Traveling', 'Cooking']