//logics(creation)
import { Schema } from "mongoose";
import Expense from "../models/Expense.js";
//CURD->Create,Retrieve,Update,Delete
export const createExpense = async (req, res ) => {
  try {
    const { title, amount, category } = req.body; //store the data came from front end
    const newExpense = await Expense.create({
      title: title, //title(define in schema):title(value fron fronten)
      amount: amount,
      category: category
    })//create is mongodb fun used to insert
    res.json({
        message:"Data inserted successfully",
        success:true

    })
  } 
  catch (error) {
     console.log("The error will be displayed in console")
   res.json({
        // message:"Server Error", 
        message:error,
        success:false

    }) 
  }
}
export const displayData=async(req,res)=>{
  try {
    const ExpenseData= await Expense.find();//mongoDb function to retrieve data from mongodb
    res.json(
      {
       message:"Hurray i got data" ,
       success:true,
       data:ExpenseData
      }
    )
  } catch (error){
  console.log(error)
   
      res.json(
      {
       message:"Error" ,
       success:true,
      }
    )
  }
}
export const singleView=async(req,res)=>{
  try {
    const id= req.params.id;//allow to access urls id
    const user= await Expense.findById(id);
    res.json(
      {
       message:"Hurray i got the ID infromation" ,
       success:true,
       data:user
      }
    )
  } catch (error) {
    console.log(error)
    res.json(
      {
       message:"Not able to find data" ,
       success:false
      
      }
    )
  }
}
export const deleteData=async(req,res)=>{
  try {
    const id= req.params.id;
    const deleteData=await Expense.findByIdAndDelete(id);
    res.json(
      {
       message:" Succesfully deleted infromation" ,
       success:true,
     
      }
    )
  } catch (error) {
    console.log(error)
    res.json(
      {
       message:"Not able to find delete" ,
       success:false
      
      }
    )
  }
}
export const updateData=async(req,res)=>{
  try {
    const id=req.params.id;
    const {title,amount,category}=req.body
    const newData= await Expense.findByIdAndUpdate(id,req.body,{new:true});
     res.json(
      {
       message:" Succesfully updateded the data" ,
       success:true,
       data:newData
      }
    )
  } catch (error)
   {
    console.log(error)
     res.json(
      {
       message:" Not able to update data" ,
       success:false,
     
      }
    )
  }
}