import bcrypt from "bcrypt";
import prisma from "../utils/prisma.js";

async function createAdmin() {
    const email = "aman@gmail.com"
    const password = "aman@9001"

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await prisma.admin.create({
        data:{
            email,
            password : hashedPassword,
        },
    });
    console.log("admin created" , admin);

};

createAdmin().catch(console.error).finally(()=> prisma.$disconnect());