const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// =======================
// In-memory Data Storage
// =======================

let users = [];
let sosAlerts = [];

// =======================
// Home Route
// =======================

app.get("/", (req, res) => {
    res.send("SafeHer Backend Running");
});

// =======================
// Register API
// =======================

app.post("/api/register", (req, res) => {

    const {
        name,
        email,
        password,
        phone,
        emergencyContact
    } = req.body;

    if (!name || !email || !password || !phone) {
        return res.status(400).json({
            message: "Please fill all required fields."
        });
    }

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(400).json({
            message: "Email already registered."
        });
    }

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        phone,
        emergencyContact
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: "Registration Successful",
        user: newUser
    });

});

// =======================
// Login API
// =======================

app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid Email or Password"
        });
    }

    res.json({
        success: true,
        message: "Login Successful",
        user
    });

});

// =======================
// SOS API
// =======================

app.post("/api/sos", (req, res) => {

    const {

        user,
        latitude,
        longitude,
        time

    } = req.body;

    const alert = {

        id: sosAlerts.length + 1,

        user,

        latitude,

        longitude,

        time,

        status: "Pending"

    };

    sosAlerts.push(alert);

    console.log("==================================");
    console.log("Emergency Alert Received");
    console.log(alert);
    console.log("==================================");

    res.json({

        success: true,

        message: "Emergency Alert Sent Successfully!"

    });

});

// =======================
// Get All SOS Alerts
// =======================

app.get("/api/sos", (req, res) => {

    res.json(sosAlerts);

});

// =======================
// Get Registered Users
// =======================

app.get("/api/users", (req, res) => {

    res.json(users);

});

// =======================
// Update SOS Status
// =======================

app.put("/api/sos/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const alert = sosAlerts.find(a => a.id === id);

    if (!alert) {
        return res.status(404).json({
            message: "Alert not found"
        });
    }

    alert.status = req.body.status || "Accepted";

    res.json({

        success: true,

        message: "Status Updated",

        alert

    });

});

// =======================
// Start Server
// =======================

app.listen(PORT, () => {

    console.log(`SafeHer Server running on http://localhost:${PORT}`);

});