import mongoose, { Document, model, Schema } from "mongoose";

export interface IMessage extends Document {
  userId: string;
  chatId: mongoose.Types.ObjectId;
  text: string;
}

const messageSchema = new Schema<IMessage>(
  {
    userId: {
      type: String,
      required: true,
    },
    chatId: {
      type: mongoose.Types.ObjectId,
      ref: "Chat",
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export const Message = model<IMessage>("Message", messageSchema);
