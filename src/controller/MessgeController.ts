import { Request, Response } from "express";
import connectMongo from "../conf/mongodb";
import { IMessage, Message } from "../models/Messages";

export class MessageController {
  public getChat(req: Request, res: Response) {}
  public async seedChat(req: Request, res: Response) {
    try {
      await connectMongo();

      await Message.deleteMany()

      const response = await Message.create([
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0001",
          text: "Hello",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0002",
          text: "Hello too",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0001",
          text: "Hello Bro",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0002",
          text: "Hello Dawg",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0002",
          text: "Whatsup",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0001",
          text: "Nuhh no much",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0001",
          text: "Just Chilling",
        },
        {
          chatId:"6adb6fe4c1aff65d632726ac",
          userId: "user_0002",
          text: "Kay ma dawg",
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
  public async getData(req: Request, res: Response) {
    try {
      await connectMongo();
      const data = await Message.find({});
      if (data) {
        return res.send({ status: true, data: data });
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
