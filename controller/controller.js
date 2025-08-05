import newSchema from "../models/model.js"
export const createData=async(req,res)=>{
    const{name,age,price,adress}=req.body
    try {
        const data=await newSchema.create({name,age,price,adress})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


export const getData=async(req,res)=>{
    
    try {
        const data=await newSchema.find()
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const getDataId=async(req,res)=>{
    
    try {
        const params=req.params
        const data=await newSchema.findOne({age: params.age})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const deleteDataId=async(req,res)=>{
    
    try {
        const params=req.params
        const data=await newSchema.deleteOne({age: params.age})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}

export const updateData=async(req,res)=>{
    const{name,age,price,adress}=req.body
    try {
        const params=req.params
        const data=await newSchema.findOneAndUpdate({age: params.age},{name,age,price,adress},{new:true})
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


