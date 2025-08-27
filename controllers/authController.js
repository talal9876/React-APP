const { getDB } = require("../db");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "supersecretkey"; 
async function registerUser(req, res) {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const db = getDB();

    const existing = await db.collection("users").findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const user = {
      name,
      email,
      password, 
      role: role || "USER",
      createdAt: new Date()
    };

    const result = await db.collection("users").insertOne(user);
    user._id = result.insertedId;

   
    return res.status(201).json({ message: "User created", user });
  } catch (err) {
    console.error("registerUser error:", err);
    return res.status(500).json({ message: "Error creating user", error: err.message });
  }
}

async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing email or password" });
    }

    const db = getDB();
    const user = await db.collection("users").findOne({ email });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    return res.status(200).json({ message: "Login successful", token });
  } catch (err) {
    console.error("loginUser error:", err);
    return res.status(500).json({ message: "Error logging in", error: err.message });
  }
}

async function getUsers(req, res) {
  try {
    const db = getDB();
    const users = await db.collection("users").find().toArray();
    return res.status(200).json({ users });
  } catch (err) {
    console.error("getUsers error:", err);
    return res.status(500).json({ message: "Error", error: err.message });
  }
}

module.exports = { registerUser, getUsers, loginUser };

