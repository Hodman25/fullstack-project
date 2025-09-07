const productModel = require("../models/productModel")
//create
const createProduct = async (req, res) =>{
    try {
        const {name, price, desc, quantity} = req.body
        const newData = productModel({
            name: name,
            price: price,
            desc: desc,
            quantity: quantity,
            prImage: req.file.filename    


        })

        await newData.save()
        res.send(newData)

    } catch (error){
        res.status(400) .json({message: "server error"})
    }
}

//read 
const readProduct = async (req, res) =>{
    const getData = await productModel.find()
    if(getData){
        res.send(getData)
    }
}

//read single 
const readSingleProduct = async (req, res) =>{
    const readSingle = await productModel.find({_id: req.params.id})
    if(readSingle){
        res.send(readSingle)
    }
}

//update
const updateProduct = async (req, res) =>{
    const updateData = await productModel.updateOne(
        {_id: req.params.id},
        {$set: req.body}
    )
    if(updateData){
        res.send(updateData)
    }
}

//delete
const deleteProduct = async (req, res) =>{
    const deleteData = await productModel.deleteOne({_id: req.params.id})
    if(deleteData){
        res.send(deleteData)
    }
}





module.exports = {createProduct, readProduct, updateProduct, deleteProduct, readSingleProduct}
  