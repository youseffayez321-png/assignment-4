const { Router } = require("express");
const { recordsale, RetrieveAllsales, RetrieveOnesale, RetrieveAllProductsWithSales, RetrieveProductsThatNeverSold, retrieve_AllSales_ProductsName_SaleDate } = require("./sales.service");
const salesRouter = Router()
// ======================recoad a sale======================
salesRouter.post("/record",recordsale)
// // ======================Retrieve all sales======================
salesRouter.get("/retrieve",RetrieveAllsales)
// // // ======================Retrieve sales for product======================
salesRouter.get("/retrieve/:id",RetrieveOnesale)

retrieve_AllSales_ProductsName_SaleDate
salesRouter.get("/retrieveAllProductsWithSales",RetrieveAllProductsWithSales)

salesRouter.get("/RetrieveProductsThatNeverSold",RetrieveProductsThatNeverSold)

salesRouter.get("/retrieve_AllSales_ProductsName_SaleDate",retrieve_AllSales_ProductsName_SaleDate)




module.exports = salesRouter