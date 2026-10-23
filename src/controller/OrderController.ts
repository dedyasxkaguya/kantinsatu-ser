import connectMongo from "../conf/mongodb"
import { IOrder, Order } from "../models/Orders"

export class OrderController{
    public static async getAllOrder():Promise<IOrder[]> {

        await connectMongo()

        return await Order.find({})
    }
}