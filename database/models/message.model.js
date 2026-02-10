import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  message: String,
  user: String,
});

const Message = mongoose.model("Message", messageSchema);

export default Message;
