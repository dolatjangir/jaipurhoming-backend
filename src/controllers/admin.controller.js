import prisma from "../utils/prisma.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { generateToken } from "../utils/adminjwt.js";

export const getAdminProfile = async (req, res) => {
  res.json({
    message: "Admin authenticated",
    adminId: req.adminId,
  });
};
export const LoginAdmin = async(req, res) =>{
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const admin = await prisma.admin.findUnique({
      where: { email },
    });

    // same message for email & password (security)
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(admin.id);

    // res.cookie("token",token, {
    //   httpOnly: true,
    //   secure: true,
    //   sameSite: "none",
    //   maxAge: 7 * 24 * 60 * 60 *1000,

    // });
    res.cookie("token", token, {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});


    // const token = jwt.sign(
    //   { id: admin.id, role: "admin" },
    //   process.env.JWT_SECRET,
    //   { expiresIn: "1d" }
    // );

    return res.status(200).json({
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        message : "login successful"
      },
    });

  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const checkAuth = (req, res) =>{
  res.json({
    success: true, 
    adminId : req.adminId
  });
}