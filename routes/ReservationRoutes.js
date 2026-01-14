// // // import express from "express";
// // // import {
// // //   createReservation,
// // //   getMyReservations,
// // //   getAllReservations,
// // //   deleteReservation
// // // } from "../controllers/ReservationController.js";

// // // import { protect, adminOnly } from "../middleware/AuthMiddleware.js";

// // // const router = express.Router();

// // // router.post("/", protect, createReservation);
// // // router.get("/my", protect, getMyReservations);
// // // router.get("/", protect, adminOnly, getAllReservations);
// // // router.delete("/:id", protect, deleteReservation);

// // // export default router;
// // import express from "express";
// // import {
// //   createReservation,
// //   getMyReservations,
// //   getAllReservations,
// //   deleteReservation
// // } from "../controllers/ReservationController.js";
// // import { protect, adminOnly } from "../middleware/AuthMiddleware.js";

// // const router = express.Router();

// // // Create reservation
// // router.post("/", protect, createReservation);

// // // Get user's reservations
// // router.get("/my", protect, getMyReservations);

// // // Get all reservations (admin)
// // router.get("/", protect, adminOnly, getAllReservations);

// // // Delete reservation
// // router.delete("/:id", protect, deleteReservation);

// // // Optional: check available tables
// // router.get("/available", async (req, res) => {
// //   try {
// //     const { date, timeSlot, guests } = req.query;
// //     const allTables = await Table.find({ capacity: { $gte: Number(guests) } });
// //     const reserved = await Reservation.find({ date, timeSlot }).distinct("table");
// //     const available = allTables.filter((t) => !reserved.includes(t._id.toString()));
// //     res.json(available);
// //   } catch (err) {
// //     res.status(500).json({ message: "Server error" });
// //   }
// // });

// // export default router;
// import express from "express";
// import {
//   createReservation,
//   getMyReservations,
//   getAllReservations,
//   deleteReservation
// } from "../controllers/ReservationController.js";
// import { protect, adminOnly } from "../middleware/AuthMiddleware.js";

// const router = express.Router();

// router.post("/", protect, createReservation);
// router.get("/my", protect, getMyReservations);
// router.get("/", protect, adminOnly, getAllReservations);
// router.delete("/:id", protect, deleteReservation);

// export default router;
import express from "express";
import { auth } from "../middleware/AuthMiddleware.js";
import {
  getAvailableTables,
  createReservation,
  getMyReservations,
  cancelReservation
} from "../controllers/ReservationController.js";

const router = express.Router();

router.get(
  "/available",
  auth,
  getAvailableTables
);

router.post(
  "/",
  auth,
  createReservation
);

router.get(
  "/myres",
  auth,
  getMyReservations
);

router.delete(
  "/:id",
  auth,
  cancelReservation
);

export default router;
