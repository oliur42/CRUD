import express from "express"
import { createData, deleteDataId, getData, getDataId, updateData } from "../controller/controller.js"
export const router=express.Router()
router.post("/data",createData)
router.get("/data",getData)
router.get("/data/:age",getDataId)
router.delete("/data/:age",deleteDataId)
router.put("/data/:age",updateData)