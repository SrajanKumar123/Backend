import mongoose from "mongoose";
const { Schema}= mongoose;
const ExpenseSchema=new Schema(
    {
        title:{
            type:String
        },
        
        amount:{
            type:Number
        },
        
        category:{
            type:String
        },
        // date:{
        //     default:now()
        // }
    },
    {
        timestamps:true
    }
)
export default mongoose.model("Expense",ExpenseSchema)