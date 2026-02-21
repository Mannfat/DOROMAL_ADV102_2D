
document.addEventListener("DOMContentLoaded", () => {
    fetchUsers();
});

// Async function to fetch user data
async function fetchUsers() {
    const userContainer = document.getElementById("users");

    try {
        // Fetch data from the API
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check if response is successful
        if (!response.ok) {
            throw new Error("Failed to fetch data from the API.");
        }

        // Convert response to JSON
        const users = await response.json();

        // loading message
        userContainer.innerHTML = "";

        // Loop through users and display required details
        users.forEach(user => {
            const userCard = document.createElement("div");
            userCard.classList.add("user-card");

            userCard.innerHTML = `
                <h3>Name: ${user.name}</h3>
                <p>Email: ${user.email}</p>
                <p>City: ${user.address.city}</p>
            `;

            userContainer.appendChild(userCard);
        });

    } catch (error) {
        // Handle errors
        userContainer.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
        console.error("Error fetching users:", error);
    }
}