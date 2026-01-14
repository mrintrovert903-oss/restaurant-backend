// import mongoose from "mongoose";

// const tableSchema = new mongoose.Schema({
//   tableNumber: Number,
//   capacity: Number
// });

// export default mongoose.model("Table", tableSchema);
import mongoose from "mongoose";

const tableSchema = new mongoose.Schema({
  tableNumber: {
     type: Number, required: true, unique: true 
    },
  capacity: { 
    type: Number, required: true 
  }
}, { timestamps: true });

export default mongoose.model("Table", tableSchema);