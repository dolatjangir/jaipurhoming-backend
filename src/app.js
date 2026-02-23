import express from "express";
import cors from "cors";
import adminRoute from "./routes/admin.route.js";
import propertyRoute from "./routes/property.route.js"
const app = express();

// app.use(cors({
//     origin: [
//     "http://localhost:3000",
//     "https://jaipurhoming.vercel.app"
//   ],
//   credentials: true,
// }));
app.use(cors({
  origin: true,
  credentials: true,
}));

app.use(express.json());
app.use("/uploads",express.static("uploads"));
app.use("/api/admin", adminRoute);
app.use("/api/property",propertyRoute);  

export default app;