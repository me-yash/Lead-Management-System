import "dotenv/config";
import bcrypt from "bcryptjs";

const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

console.log(passwordHash);