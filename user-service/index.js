const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3001;

app.use(bodyParser.json());

// In-memory database
let users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" }
];

// GET all users
// Returns the current list of users from the in-memory array
app.get('/users', (req, res) => {
    console.log(`[Users] GET /users - Returning ${users.length} users`);
    res.json(users);
});

// GET user by ID
// Fetches a single user by their numeric ID
app.get('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    console.log(`[Users] GET /users/${userId}`);
    const user = users.find(u => u.id === userId);

    if (!user) {
        console.warn(`[Users] User ${userId} not found`);
        return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
});

// POST create user
// Adds a new user to the system
// Expects: { "name": "...", "email": "..." }
app.post('/users', (req, res) => {
    console.log("[Users] POST /users - Received request body:", req.body);
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        console.error("[Users] POST /users - Missing fields");
        return res.status(400).json({ message: "Name and email are required" });
    }

    const newUser = {
        id: users.length + 1, // Simple ID generation
        name,
        email
    };
    users.push(newUser);
    console.log(`[Users] Created user with ID ${newUser.id}`);
    res.status(201).json(newUser);
});

app.listen(PORT, () => {
    console.log(`User Service running on port ${PORT}`);
});
