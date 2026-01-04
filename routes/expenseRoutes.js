import express from "express";
import { createExpense, deleteData, displayData, singleView, updateData } from "../Controller/ExpenseController.js";
//instance
const router=express.Router();
//routess
//syntax- instance.HttpMethod('path',handler)
router.post('/add',createExpense);
router.get('/view',displayData);
router.get('/singleview/:id',singleView);
router.delete('/delete/:id',deleteData);
router.put('/update/:id',updateData);

export default router;