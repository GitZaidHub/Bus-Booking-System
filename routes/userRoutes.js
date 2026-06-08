const express = require("express");
const router = express.Router();
const pool = require("../db");

/*
POST /users
Add User
*/

router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    const [result] = await pool.execute(
      "INSERT INTO Users(name,email) VALUES (?,?)",
      [name, email]
    );

    console.log(`User Added: ${result.insertId}`);

    res.status(201).json({
      message: "User added successfully",
      id: result.insertId
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

/*
GET /users
Get All Users
*/

router.get("/", async (req, res) => {
  try {
    const [users] = await pool.execute(
      "SELECT * FROM Users"
    );

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;