import express from "express";
import adminAuth from "../middleware/admin.middleware.js";
import upload from "../middleware/uploadProperty.js";
import {
  addProperty,
  getProperties,
  deleteProperty,
  updateProperty
} from "../controllers/property.controller.js";

const router = express.Router();

router.post("/", adminAuth, upload.single("image"), addProperty);
router.get("/", getProperties);
router.delete("/:id", adminAuth, deleteProperty);
router.put("/:id", adminAuth , upload.single("image"), updateProperty);

export default router;
