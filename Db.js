import mongoose from "mongoose";
const mongo_Url="mongodb+srv://srajankumar173:srajankumar173@cluster0.n4gende.mongodb.net/"
const mongoConnection=()=>{
    try {
        const connection = mongoose.connect(mongo_Url)
        console.log("Database Connected")
    } catch (error) {
        // console.log("Error in Database")
        console.log(error)
    }
}
export default mongoConnection;
