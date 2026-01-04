import mongoose from "mongoose";

const {Schema}=mongoose;//schema variable
const userSchema=new Schema(
    {
        name:{
            type:String
    },
    email:{
        type:String
    },
    phone:{
        type:Number
    },
}
)
export default userSchema;