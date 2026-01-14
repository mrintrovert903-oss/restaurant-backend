import mongoose from "mongoose";
import dotenv from "dotenv";
import Table from "./model/Table.js";

dotenv.config();

const tables = [
  { tableNumber: 1, capacity: 2 },
  { tableNumber: 2, capacity: 2 },
  { tableNumber: 3, capacity: 4 },
  { tableNumber: 4, capacity: 4 },
  { tableNumber: 5, capacity: 6 },
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected. Seeding tables...");

    // Optional: delete existing tables first
    await Table.deleteMany({});

    // Insert new tables
    await Table.insertMany(tables);

    console.log("Tables seeded successfully!");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
