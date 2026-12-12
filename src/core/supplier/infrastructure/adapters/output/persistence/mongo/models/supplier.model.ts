import { model, Schema } from "mongoose";

const supplierSchema = new Schema(
  {
    suppliername: String,
    email: String,
    phone: Number,
    createdAt: Date,
  },
  {
    timestamps: true,
  },
);

export const SupplierModel = model("Supplier", supplierSchema);
