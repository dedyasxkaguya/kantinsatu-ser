import mongoose, { model, Schema } from "mongoose";

export interface IChat extends Document {
  participants: string[];
}

const chatSchema = new Schema<IChat>(
  {
    participants: {
      type: [String],
      required: true,
    },
  },
  { timestamps: true },
);

export const Chat = model<IChat>("Chat", chatSchema);
