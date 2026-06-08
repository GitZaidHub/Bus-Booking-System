const express = require("express");
const router = express.Router();
const pool = require("../db");

/*
POST /buses
Add Bus
*/

router.post("/", async (req, res) => {
  try {
    const {
      busNumber,
      totalSeats,
      availableSeats
    } = req.body;

    const [result] = await pool.execute(
      `INSERT INTO Buses
      (busNumber,totalSeats,availableSeats)
      VALUES (?,?,?)`,
      [
        busNumber,
        totalSeats,
        availableSeats
      ]
    );

    console.log(`Bus Added: ${result.insertId}`);

    res.status(201).json({
      message: "Bus added successfully",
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
GET /buses/available/:seats
*/

router.get("/available/:seats", async (req, res) => {
  try {
    const seats = Number(req.params.seats);

    const [buses] = await pool.execute(
      `SELECT *
       FROM Buses
       WHERE availableSeats > ?`,
      [seats]
    );

    res.status(200).json(buses);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = router;