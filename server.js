const express = require('express');
const app = express();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

require("./config/db");
const User = require("./models/User");

app.use(express.json());

const SECRET_KEY = "mysecretkey";


// ✅ Register
app.post("/register", async (req, res) => {
    try {
        const { name, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            password: hashedPassword
        });

        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// ✅ Login + JWT Token
app.post("/login", async (req, res) => {
    try {
        const { name, password } = req.body;

        const user = await User.findOne({ name });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({
                message: "Invalid password"
            });
        }

        // ✅ Generate JWT token
        const token = jwt.sign(
            { id: user._id, name: user.name },
            SECRET_KEY,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// ✅ Middleware to verify token
function verifyToken(req, res, next) {

    const authHeader = req.headers["authorization"];

    if (!authHeader) {
        return res.status(403).json({
            message: "Token required"
        });
    }

    const token = authHeader.split(" ")[1];

    jwt.verify(token, SECRET_KEY, (err, decoded) => {

        if (err) {
            return res.status(401).json({
                message: "Invalid token"
            });
        }

        req.user = decoded;
        next();
    });
}


// ✅ Protected route
app.get("/profile", verifyToken, (req, res) => {

    res.json({
        message: "Welcome to profile",
        userData:{userId:req.user.id, userName:req.user.name}

    });

});


// ✅ Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
