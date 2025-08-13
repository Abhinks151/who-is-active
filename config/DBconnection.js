import mongoose from "mongoose";


async function connection(){
  try {
    await mongoose.connect('mongodb://localhost:27017/whenWasActive');
    console.log("Connected to DB");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

export default connection;