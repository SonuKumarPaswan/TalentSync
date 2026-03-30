import mongoose from "mongoose";
import {use} from "react";
const connectionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    connectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status_accepted: {type: Boolean, default: false},
  },
  {timestamps: true},
);

const Connection = mongoose.model("Connection", connectionSchema);
export default Connection;