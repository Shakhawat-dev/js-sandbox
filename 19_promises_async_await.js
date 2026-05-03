const myPromise = new Promise((resolve, reject) => {
    const randomNumber = Math.random();
    setTimeout(() => {  
        if (randomNumber > 0.5) {
            resolve("Promise resolved!");
        } else {
            reject("Promise rejected!");
        }
    }, 1000);
});

myPromise.then((message) => {
    console.log('Result using then: ', message); // Output: Promise resolved!
}).catch((error) => {
    console.error('Error using catch: ', error); // Output: Promise rejected!
});

// Example of using async/await
async function fetchData() {
    try {
        const result = await myPromise;
        console.log('Result using async/await: ', result); // Output: Promise resolved!
    } catch (error) {
        console.error('Error using async/await: ', error); // Output: Promise rejected!
    }
};
fetchData();