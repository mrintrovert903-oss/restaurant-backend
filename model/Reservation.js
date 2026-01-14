// import mongoose from "mongoose";

// const reservationSchema = new mongoose.Schema({
//   user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   table: { type: mongoose.Schema.Types.ObjectId, ref: "Table" },
//   date: String,
//   timeSlot: String,
//   guests: Number
// });

// export default mongoose.model("Reservation", reservationSchema);
import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    table: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Table",
      required: true,
    },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    guests: { type: Number, required: true },
    status: { type: String, enum: ["active", "cancelled"], default: "active" },
  },
  { timestamps: true }
);

export default mongoose.model("Reservation", reservationSchema);
