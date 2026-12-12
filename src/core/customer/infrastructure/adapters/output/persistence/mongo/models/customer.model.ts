import { string } from "joi";
import { model, Schema } from "mongoose";


const customerSchema = new Schema({
    customerName: String,
    email: String,
    addres: String,
    phoneNumber: string,
},
    { 
        timestamps: true,
    }
)

export const CustomerModel = model("Customer", customerSchema);