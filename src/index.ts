import express, { type Express, type Request, type Response } from "express";
import { sendOrderMessage, sendWhatsAppMessage } from "./controller/whatsapp";
import cors from "cors";
import { MessageController } from "./controller/MessgeController";
import { ChatController } from "./controller/ChatControler";

const app: Express = express();

app.use(
  cors({
    origin: (origin, callback) => {
      // Izinkan jika tidak ada origin (seperti Postman atau server-to-server) 
      // atau jika berasal dari localhost atau berakhiran .vercel.app
      if (!origin || origin.startsWith("http://localhost") || origin.endsWith(".vercel.app")) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

const port = 8080;

const messageController = new MessageController()
const chatController = new ChatController()

app.get("/", (req: Request, res: Response) => {
  res.send({ status: true, data: "Hello World, this is temooin Server" });
});

app.get("/chat", async (req: Request, res: Response) => {
  try {
    const chat = await sendWhatsAppMessage({
      phones: ["6281211005944"],
      message: `https://temooin.vercel.app \n\nHalo Temooers!\nIni adalah pesan testing dari sistem TEMOO.Really nice to meet you!\n\nSistem Chat telah berjalan !!!`,
    });
    if (chat) {
      res.send({ status: true, data: "Successfully Send" });
    } else {
      res.send({ status: false, data: "Unsuccesfull Send" });
    }
  } catch (e) {
    if (e instanceof Error) res.send({ status: false, data: e.message });
    else res.send({ status: false, data: "Unknown Error" });
  }
});
app.post("/chat/order", async (req: Request, res: Response) => {
  try {
    const orderData = req.body.order; 
    if (!orderData) {
      return res.status(400).send({ status: false, data: "Order data is missing" });
    }
    const chat = await sendOrderMessage(orderData).catch( async (err) => {
      console.error("Gagal mengirim pesan order:", err instanceof Error ? err.message : err);
      await sendWhatsAppMessage({
        phones: ["6281211005944"],
        message: `https://temooin.vercel.app \n\nHalo Admin!\n\nAPI telah menunjukkan bahwa sistem wa sedang error khususnya di bagian order !!!`,
      })
      return null;
    });

    if (chat) {
      return res.status(200).send({ status: true, data: orderData });
    } else {
      await sendWhatsAppMessage({
        phones: ["6281211005944"],
        message: `https://temooin.vercel.app \n\nHalo Admin!\n\nAPI telah menunjukkan bahwa sistem wa sedang error khususnya di bagian order !!!`,
      }).catch((err) => {
        console.error("Gagal mengirim pesan error ke admin:", err instanceof Error ? err.message : err);
      });

      return res.status(500).send({ status: false, data: "Gagal mengirim pesan WhatsApp" });
    }
    
  } catch (e) {
    if (e instanceof Error) {
      return res.status(500).send({ status: false, data: e.message });
    } else {
      return res.status(500).send({ status: false, data: "Unknown Error" });
    }
  }
});


app.get("/chat/error", async (req: Request, res: Response) => {
  await sendWhatsAppMessage({
    phones: ["6281211005944"],
    message: `https://temooin.vercel.app \n\nHalo Admin!\n\nAPI telah menunjukkan bahwa sistem wa sedang error khususnya di bagian order !!!`,
  });
});

app.get("/message/seed",(req:Request, res:Response) => messageController.seedChat(req, res))
app.get("/messages",(req:Request, res:Response) => messageController.getData(req, res))

app.get("/chatroom/seed",(req:Request, res:Response) => chatController.seedData(req, res))
app.post("/chatroom/findroom",(req:Request, res:Response) => chatController.findData(req, res))

app.post("/chatroom",(req:Request, res:Response) => chatController.storeData(req, res))
app.get("/chatroom",(req:Request, res:Response) => chatController.getData(req, res))

app.listen(port);
