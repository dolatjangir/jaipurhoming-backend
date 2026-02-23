import express from "express";
import  AdminAuth from "../middleware/admin.middleware.js";
import { LoginAdmin , checkAuth, getAdminProfile } from "../controllers/admin.controller.js";

const router = express.Router();
router.post("/login",LoginAdmin);
router.get("/me", AdminAuth, getAdminProfile);
router.get("/check",AdminAuth,checkAuth)

export default router;