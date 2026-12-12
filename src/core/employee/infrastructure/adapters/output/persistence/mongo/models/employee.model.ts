import { model, Schema } from "mongoose";


const employeeSchema = new Schema({
    id: string,
    employeename: string,
    email: string,
    createdAt: Date,
    position: string,
    salary: number
},
    {
        timestamps: true,
    }
)

export const EmployeeModel = model("Employee", employeeSchema);
