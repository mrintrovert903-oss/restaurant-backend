// import Table from "../model/Table.js";

// export const getTables = async (req, res) => {
//   const tables = await Table.find();
//   res.json(tables);
// };

// export const createTable = async (req, res) => {
//   const table = await Table.create(req.body);
//   res.status(201).json(table);
// };

// export const deleteTable = async (req, res) => {
//   await Table.findByIdAndDelete(req.params.id);
//   res.json({ message: "Table removed" });
// };
import Table from "../model/Table.js";

// Get all tables (admin only)
export const getTables = async (req, res) => {
  try {
    const tables = await Table.find();
    res.json(tables);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Create new table
export const createTable = async (req, res) => {
  try {
    const table = await Table.create(req.body);
    res.status(201).json(table);
  } catch (err) {
    res.status(400).json({ message: "Failed to create table" });
  }
};

// Delete a table
export const deleteTable = async (req, res) => {
  try {
    await Table.findByIdAndDelete(req.params.id);
    res.json({ message: "Table removed" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete table" });
  }
};
