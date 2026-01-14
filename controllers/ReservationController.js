// // import Reservation from "../model/Reservation.js";
// // import Table from "../model/Table.js";

// // export const createReservation = async (req, res) => {
// //   const { date, timeSlot, guests } = req.body;

// //   // find tables that fit capacity
// //   const tables = await Table.find({ capacity: { $gte: guests } });

// //   for (let table of tables) {
// //     const conflict = await Reservation.findOne({
// //       table: table._id,
// //       date,
// //       timeSlot
// //     });

// //     if (!conflict) {
// //       const reservation = await Reservation.create({
// //         user: req.user.id,
// //         table: table._id,
// //         date,
// //         timeSlot,
// //         guests
// //       });

// //       return res.status(201).json(reservation);
// //     }
// //   }

// //   res.status(400).json({ message: "No available tables for this time slot" });
// // };

// // export const getMyReservations = async (req, res) => {
// //   const reservations = await Reservation.find({ user: req.user.id })
// //     .populate("table");
// //   res.json(reservations);
// // };

// // export const getAllReservations = async (req, res) => {
// //   const reservations = await Reservation.find()
// //     .populate("user table");
// //   res.json(reservations);
// // };

// // export const deleteReservation = async (req, res) => {
// //   await Reservation.findByIdAndDelete(req.params.id);
// //   res.json({ message: "Reservation cancelled" });
// // };
// import Reservation from "../model/Reservation.js";
// import Table from "../model/Table.js";

// // Create reservation (auto-assign table)
// export const createReservation = async (req, res) => {
//   try {
//     const { date, timeSlot, guests } = req.body;

//     const tables = await Table.find({ capacity: { $gte: guests } });

//     for (let table of tables) {
//       const conflict = await Reservation.findOne({
//         table: table._id,
//         date,
//         timeSlot
//       });

//       if (!conflict) {
//         const reservation = await Reservation.create({
//           user: req.user.id,
//           table: table._id,
//           date,
//           timeSlot,
//           guests
//         });
//         return res.status(201).json(reservation);
//       }
//     }

//     res.status(400).json({ message: "No available tables for this time slot" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Get user's reservations
// export const getMyReservations = async (req, res) => {
//   try {
//     const reservations = await Reservation.find({ user: req.user.id }).populate("table");
//     res.json(reservations);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Get all reservations (admin)
// export const getAllReservations = async (req, res) => {
//   try {
//     const reservations = await Reservation.find().populate("user table");
//     res.json(reservations);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Delete reservation
// export const deleteReservation = async (req, res) => {
//   try {
//     await Reservation.findByIdAndDelete(req.params.id);
//     res.json({ message: "Reservation cancelled" });
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// };
import Reservation from "../model/Reservation.js";
import Table from "../model/Table.js";

export const getAvailableTables = async (req, res) => {
  try {
    const { date, timeSlot, guests } = req.query;

   const guestCount = Number(guests);

const suitableTables = await Table.find({
  capacity: { $gte: guestCount },
});


    const existingReservations = await Reservation.find({
      date: new Date(date),
      timeSlot,
      status: "active",
    }).select("table");

    const bookedTableIds = existingReservations.map((r) =>
      r.table.toString()
    );

    const availableTables = suitableTables.filter(
      (table) => !bookedTableIds.includes(table._id.toString())
    );

    res.json(availableTables);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const createReservation = async (req, res) => {
  try {
    const { tableId, date, timeSlot, guests } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({ msg: "User not authenticated" });
    }

    const table = await Table.findById(tableId);
    if (!table) return res.status(404).json({ msg: "Table not found" });

    if (table.capacity < guests)
      return res.status(400).json({ msg: "Table capacity insufficient" });

    const existingReservation = await Reservation.findOne({
      table: tableId,
      date: new Date(date),
      timeSlot,
      status: "active",
    });

    if (existingReservation)
      return res.status(400).json({ msg: "Table already booked for this time slot" });

    const reservation = new Reservation({
      user: req.user.id, // ✅ now safe
      table: tableId,
      date: new Date(date),
      timeSlot,
      guests,
      status: "active",
    });

    await reservation.save();
    await reservation.populate("table");

    res.status(201).json(reservation);
  } catch (err) {
    console.error(err); // logs the actual error for debugging
    res.status(500).json({ msg: "Server error" });
  }
};


export const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({
      user: req.user.id,
    })
      .populate("table")
      .sort({ date: -1 });

    res.json(reservations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};

export const cancelReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ msg: "Reservation not found" });
    }

    if (reservation.user.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Not authorized" });
    }

    reservation.status = "cancelled";
    await reservation.save();

    res.json({ msg: "Reservation cancelled" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
};
