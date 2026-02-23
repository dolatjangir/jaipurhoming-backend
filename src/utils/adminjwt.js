// utils/adminjwt.js
import jwt from "jsonwebtoken";

export const generateToken = (adminId) => {
  return jwt.sign(
    { id: adminId, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};
