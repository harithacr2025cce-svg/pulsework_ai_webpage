
import express from "express";

const app = express();

app.use(express.json());

// Sample users
const users = [
    {
        id: 1,
        name: "Haritha",
        email: "haritha@gmail.com"
    },
    {
        id: 2,
        name: "Arun",
        email: "arun@gmail.com"
    },
    {
        id: 3,
        name: "Priya",
        email: "priya@gmail.com"
    }
];

// Validate user
export function isValidUser(user) {

    if (!user) {
        return false;
    }

    if (!user.name || !user.email) {
        return false;
    }

    if (!user.email.includes("@")) {
        return false;
    }

    return true;
}

// Find user by ID
export function findUserById(userList, id) {

    return userList.find(
        user => user.id === Number(id)
    );
}

// Search user
export function searchUser(userList, searchName) {

    return userList.filter(user =>
        user.name.toLowerCase().includes(searchName.toLowerCase())
    );
}

// Get all users
export function getAllUsers() {

    return users;
}

// Get user count
export function getUserCount(userList) {

    return userList.length;
}

// GET all users
app.get("/users", (req, res) => {

    res.status(200).json(getAllUsers());

});

// GET user by ID
app.get("/users/:id", (req, res) => {

    const user = findUserById(users, req.params.id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.status(200).json(user);

});

// POST validate user
app.post("/users/validate", (req, res) => {

    const valid = isValidUser(req.body);

    res.status(200).json({
        valid: valid
    });

});

// Start server only when running Server.js directly
if (
    process.argv[1] &&
    import.meta.url === new URL(`file://${process.argv[1]}`).href
) {

    app.listen(5000, () => {
        console.log("Server running on port 5000");
    });

}

export default app;
