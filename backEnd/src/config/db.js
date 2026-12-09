import dns from "node:dns";
import mongoose from "mongoose";

const connectDB = async () => {
    dns.setServers(["8.8.8.8"]);
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected");
};

export default connectDB;