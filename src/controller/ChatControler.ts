import { Request, Response } from "express";
import connectMongo from "../conf/mongodb";
import { Chat } from "../models/Chat";
import { Message } from "../models/Messages";

export class ChatController {
  public async getData(req: Request, res: Response) {
    try {
      await connectMongo();

      const data = await Chat.find({});

      return res.send({ status: true, data: data });
    } catch (e) {
      if (e instanceof Error)
        return res.send({ status: false, data: e.message });
      else return res.send({ status: false, data: "Unknown Error" });
    }
  }
  public async storeData(req: Request, res: Response) {
    try {
      await connectMongo()
      const newData = await req.body
      const data = await Chat.create(newData)

      return res.send({ status: true, data: data });
    } catch (e) {
      if (e instanceof Error)
        return res.send({ status: false, data: e.message });
      return res.send({ status: false, data: "Unknown Error" });
    }
  }
  public async findData(req:Request, res:Response){
    try {
      await connectMongo()
      const fromId = await req.body.from
      const intoId = await req.body.to

      const participants = [fromId, intoId]

      const chatRoom = await Chat.findOne({participants:{
        $all:participants,
        $size:participants.length
      }}).lean()
      
      if(chatRoom){

        const messages = await Message.find({ chatId:chatRoom._id})

        const data = {
          ...chatRoom,
          messages:messages
        }

        return res.send({ status: true, data: data });
      }else{
        return res.send({ status: false, data: "Chatroom not found" });
      }
    } catch (e) {
      if (e instanceof Error)
        return res.send({ status: false, data: e.message });
      return res.send({ status: false, data: "Unknown Error" });
    }
  }
  public async seedData(req: Request, res: Response) {
    try {
      await connectMongo();
      const response = await Chat.create([
        {
          participants: ["user_0001", "user_0002"],
        },
        {
          participants: ["user_0001", "user_0003"],
        },
        {
          participants: ["user_0002", "user_0003"],
        },
      ]);
      if (response) {
        return res.send({ status: true, data: response });
      } else {
        return res.send({ status: false, data: "Unknown Error" });
      }
    } catch (e) {
      if (e instanceof Error)
        return res.send({ status: false, data: e.message });
      return res.send({ status: false, data: "Unknown Error" });
    }
  }
}
