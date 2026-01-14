import jwt from "jsonwebtoken";

// export const auth = (req, res, next) => {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.status(401).json({ message: "Not authorized" });
//   }

//   const token = authHeader.split(" ")[1];

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.user = {
//       id: decoded.id || decoded._id,
//       role: decoded.role || "customer",
//     };

//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Token invalid" });
//   }
// };

// export const auth = (req, res, next) => {
//   console.log("AUTH HEADER >>>", req.headers.authorization);

//   if (!req.headers.authorization) {
//     return res.status(401).json({ message: "No auth header" });
//   }

//   const token = req.headers.authorization.split(" ")[1];

//   console.log("TOKEN >>>", token);

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     console.log("DECODED >>>", decoded);

//     req.user = {
//       id: decoded.id || decoded._id,
//       role: decoded.role,
//     };

//     next();
//   } catch (err) {
//     console.log("JWT ERROR >>>", err.message);
//     return res.status(401).json({ message: "Token invalid" });
//   }
// };

export const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ FIXED
    req.user = {
      id: decoded.user.id,
      role: decoded.user.role,
    };

    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalid" });
  }
};

export const adminAuth = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};
