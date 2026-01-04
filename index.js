import express from "express";
import cors from 'cors'
import mangoConnection from "./Db.js";
import ExpenseRoute from "./routes/expenseRoutes.js";
const app=express();
//middleware
app.use(express.json())//used for access data sended by frontend 
app.use(cors())//Cors used to connect frontend and backend

mangoConnection();
app.get('/test',(req,res)=>{
    res.send("Hi iam Backend")

})
const port=7000;
app.use('/expense',ExpenseRoute);//creating middleware it navigate to expenseRoutes
app.listen(port,()=>{
    console.log("backend is running on port"+port)
})//app is instance used from express package

