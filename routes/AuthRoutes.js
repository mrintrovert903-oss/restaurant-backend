// import express from "express";
// import { register, login } from "../controllers/AuthController.js";

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);

// export default router;
import express from "express";
import {
  register,
  login,
  seedTables
} from "../controllers/AuthController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/seed-tables", seedTables);

export default router;
