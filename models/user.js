import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
  name: {
    type:String,
    required: true,
    unique: true
  },
  lastSeen: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  socketId:{
    type: String

  }
});


export default mongoose.model("User", userSchema);