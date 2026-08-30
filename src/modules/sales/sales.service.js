
const { db } = require("../../DB/connectionDB.js");

// ======================recoad a sale======================
recordsale = async(req, res, next)=>{
    const {ProductID, QuantitySold, date} =req.body
    const readquery = "select StockQuantity from products where ProductID =?"
    const query = "insert into sales(ProductID, QuantitySold, SaleDate ) values (?,?,?)"
    const updatequery = " update products set StockQuantity = ?  where ProductID =?"
    try {
        const [stock] = await db.execute(readquery, [ProductID])
        if(QuantitySold > stock[0].StockQuantity){
            return res.status(400).json({message:"dont have this quantity in stock"})
        }
        const [result] = await db.execute(updatequery, [stock[0].StockQuantity - QuantitySold ,ProductID])
        if(result?.affectedRows > 0){
            res.status(200).json({message:"sale added"})
            await db.execute(query,[ProductID, QuantitySold, date??new Date()])
            return res.status(200).json({message:"done"})
        }
        res.status(404).json({message:"failed to record"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

// // ======================Retrieve all sales======================
RetrieveAllsales = async(req,res,next)=> {
    const query = "select * from sales"
    try {
        const [sale] = await db.execute(query)
        if(sale?.length > 0){
            return res.status(200).json({message:"all sales", sale}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

// // ======================Retrieve sale======================
RetrieveOnesale = async(req,res,next)=> {
    const { id } = req.params;
    const query = "select * from sales where SaleID=?"
    try {
        const [sale] = await db.execute(query,[id])
        if(sale?.length > 0){
            return res.status(200).json({message:"done",sale}) 
        }
        res.status(404).json({message:"SaleID is not exist"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

RetrieveAllProductsWithSales = async(req,res,next)=> {
    const query = "SELECT products.*, SUM(sales.QuantitySold)as totalSold FROM products LEFT JOIN sales  ON products.ProductID=sales.ProductID GROUP BY products.ProductID;"
    try {
        const [sale] = await db.execute(query)
        if(sale?.length > 0){
            return res.status(200).json({message:"products_sales", sale}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

RetrieveProductsThatNeverSold = async(req,res,next)=> {
    const query = "SELECT products.*, sales.QuantitySold FROM products LEFT JOIN sales  ON products.ProductID=sales.ProductID WHERE sales.QuantitySold is null "
    try {
        const [result] = await db.execute(query)
        if(result?.length > 0){
            return res.status(200).json({message:"Products That Never Sold", result}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

retrieve_AllSales_ProductsName_SaleDate = async(req,res,next)=> {
    const query = "SELECT products.ProductName, sales.QuantitySold, sales.SaleDate FROM products RIGHT JOIN sales ON products.ProductID = sales.ProductID "
    try {
        const [result] = await db.execute(query)
        if(result?.length > 0){
            return res.status(200).json({message:"All sales", result}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

module.exports = {
    recordsale, RetrieveAllsales, RetrieveOnesale, RetrieveAllProductsWithSales, RetrieveProductsThatNeverSold, retrieve_AllSales_ProductsName_SaleDate
}