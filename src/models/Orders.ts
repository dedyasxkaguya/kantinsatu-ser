import mongoose, { Document, model, Schema} from "mongoose"

export interface IOrder extends Document{
    itemId:mongoose.Types.ObjectId,
    name:string,
    contact:string,
    className:string,
    note:string,
    status:string,
    qty:number
}

const OrderSchema = new Schema<IOrder>({
     itemId:{type:mongoose.Types.ObjectId, required:true},
    name:{type:String, required:true},
    contact:{type:String, required:true},
    className:{type:String, required:true},
    note:{type:String, required:true},
    status:{type:String, required:true},
    qty:{type:Number, required:true}
})

export const Order = model<IOrder>('Order',OrderSchema)