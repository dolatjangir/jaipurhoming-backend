// middleware/admin.middleware.js
import jwt from "jsonwebtoken";

const AdminAuth = (req, res, next) => {
  try {
    let token;

    // 1️⃣ Check Authorization Header
    if (req.headers.authorization?.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    // 2️⃣ Check Cookie
    if (!token && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.adminId = decoded.id;
    

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

export default AdminAuth;



// import jwt from "jsonwebtoken";

//  const AdminAuth = (req, res , next) =>{
//     const authHeader = req.headers.authorization || req.cookie.authorization;
//     if(!authHeader) return res.status(401).json({message:"no token provided"});

//     const token = authHeader.split(" ")[1];
//     try{
//      const decoded = jwt.verify(token , process.env.JWT_SECRET);
//      req.adminId = decoded.id;
//         next();
//     }catch(error){
//        return res.status(401).json({message:"invalid or expired token"});
//     }
// };
// export default AdminAuth;