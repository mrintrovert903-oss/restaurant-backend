import express from "express";
import { auth, adminAuth } from "../middleware/AuthMiddleware.js";
import {getAllReservations,
    getReservationsByDate,
    cancelReservationByAdmin,
    updateReservationByAdmin,
    getAllTables,
    createTable,
    updateTable,
    deleteTable
} from "../controllers/AdminController.js";

const router = express.Router();

// Reservations
router.get(
  "/reservations",
  auth,
  adminAuth,
  getAllReservations
);

router.get(
  "/reservations/date/:date",
  auth,
  adminAuth,
  getReservationsByDate
);

router.delete(
  "/reservations/:id",
  auth,
  adminAuth,
  cancelReservationByAdmin
);

router.put(
  "/reservations/:id",
  auth,
  adminAuth,
  updateReservationByAdmin
);

// Tables
router.get("/tables", auth, adminAuth, getAllTables);
router.post("/tables", auth, adminAuth, createTable);

router.put("/tables/:id", auth, adminAuth, updateTable);

router.delete("/tables/:id", auth, adminAuth, deleteTable);

export default router;
