// Example of using fetch to get data from an API
// fetch('https://jsonplaceholder.typicode.com/posts')
// .then(response => response.json())
// .then(data => {
//    console.log(data);
// })
// .catch(error => console.error('Error fetching data:', error));

// Example of using async/await to fetch data
async function fetchPosts() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
fetchPosts();   