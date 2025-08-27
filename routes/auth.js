const express = require("express");
const router = express.Router();
const { registerUser, getUsers, loginUser } = require("../controllers/authController");

router.post("/signup", registerUser);
router.post("/signin", loginUser);   
router.get("/users", getUsers);

module.exports = router;