import { model, Schema } from "mongoose";


const employeeSchema = new Schema({
    employeename: String,
    email: String,
    position: String,
    salary: Number
},
    {
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeeSchema);
