const { db } = require("../../DB/connectionDB.js");

//==============================create product==============================
createproduct = async(req,res,next)=> {
    const {name,price,stock,supplierID} =req.body;
    const query = "insert into Products(ProductName, Price, StockQuantity, SupplierID) values(?,?,?,?)"
    try {
        const [product] = await db.execute(query,[name,price,stock,supplierID])
        if(product?.affectedRows > 0){
            return res.status(200).json({message:"product created"}) 
        }
        res.status(404).json({message:"falid to create"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}
//==============================Retrieve All products==============================
RetrieveAllproducts = async(req,res,next)=> {
    const query = "select * from Products"
    try {
        const [product] = await db.execute(query)
        if(product?.length > 0){
            return res.status(200).json({message:"all products", product}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

//==============================Retrieve One product==============================
RetrieveOneproduct = async(req,res,next)=> {
    const { id } = req.params;
    const query = "select * from Products where ProductID=?"
    try {
        const [product] = await db.execute(query,[id])
        if(product?.length > 0){
            return res.status(200).json({message:"done", product}) 
        }
        res.status(404).json({message:"ProductID is not exist"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

//==============================Retrieve One products==============================
updateproduct = async(req,res,next)=> {
    const {id, name, price, stock, supplierID} = req.body;
    const query = "update products set ProductName =?, Price =?, StockQuantity =?, supplierID=? where ProductID=?"
    try {
        const [product] = await db.execute(query,[name, price, stock, supplierID, id])
        if(product?.affectedRows > 0){
            return res.status(200).json({message:"producted updated"}) 
        }
        res.status(404).json({message:"failed to  update"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}
//==============================delet product==============================
deleteproduct = async(req,res,next)=> {
    const {id} = req.body;
    const query = "delete from products where ProductID=?"
    try {
        const [product] = await db.execute(query, [id])
        if(product?.affectedRows > 0){
            return res.status(200).json({message:"producted deleted"}) 
        }
        res.status(404).json({message:"failed to  delete"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}


RetrieveOneproduct = async(req,res,next)=> {
    
    const query = "select * from Products where ProductID=?"
    try {
        const [product] = await db.execute(query,[id])
        if(product?.length > 0){
            return res.status(200).json({message:"done", product}) 
        }
        res.status(404).json({message:"ProductID is not exist"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

RetrieveProductsWithHighestStock = async(req,res,next)=> {
    const query = "SELECT ProductID,ProductName,StockQuantity from products LIMIT 1 "
    try {
        const [result] = await db.execute(query)
        if(result?.length > 0){
            return res.status(200).json({message:"product With Highest stock", result}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

module.exports = {
    createproduct, RetrieveAllproducts, RetrieveOneproduct, updateproduct, deleteproduct,
    RetrieveProductsWithHighestStock
}