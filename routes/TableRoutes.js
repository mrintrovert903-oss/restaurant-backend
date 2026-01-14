// import express from "express";
// // const express = require("express");
// import { getTables, createTable, deleteTable } from "../controllers/TableController.js";
// import { protect, adminOnly } from "../middleware/AuthMiddleware.js";

// const router = express.Router();

// router.get("/", protect, adminOnly, getTables);
// router.post("/", protect, adminOnly, createTable);
// router.delete("/:id", protect, adminOnly, deleteTable);

// export default router;
// import express from "express";
// import { getTables, createTable, deleteTable } from "../controllers/TableController.js";
// import { protect, adminOnly } from "../middleware/AuthMiddleware.js";
// import Table from "../model/Table.js";
// const router = express.Router();

// router.get("/", protect, adminOnly, getTables);
// router.post("/", protect, adminOnly, createTable);
// router.delete("/:id", protect, adminOnly, deleteTable);
// router.get("/available", async (req, res) => {
//   try {
//     const { date, timeSlot, guests } = req.query;

//     if (!date || !timeSlot || !guests) {
//       return res.status(400).json({ message: "Missing query parameters" });
//     }

//     // Find tables that can seat the requested guests
//     const allTables = await Table.find({ capacity: { $gte: Number(guests) } });

//     // Find tables already reserved at this date & time
//     const reserved = await Reservation.find({ date, timeSlot }).distinct("table");

//     // Filter out reserved tables
//     const available = allTables.filter((t) => !reserved.includes(t._id.toString()));

//     res.json(available);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// });
// export default router;
