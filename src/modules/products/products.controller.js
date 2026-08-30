const { Router } = require("express");
const { createproduct, RetrieveOneproduct, updateproduct, deleteproduct, RetrieveAllproducts, RetrieveProductsWithHighestStock } = require("./products.service.js");
const productsRouter = Router()
// ======================Create a product======================
productsRouter.post("/create",createproduct)
// ======================Retrieve all products======================
productsRouter.get("/retrieve",RetrieveAllproducts)
// ======================Retrieve a product by ID======================
productsRouter.get("/retrieve/:id",RetrieveOneproduct)
// ======================Update a product======================
productsRouter.patch("/update",updateproduct)
// ======================Delete a product======================
productsRouter.delete("/delete",deleteproduct)

productsRouter.get("/RetrieveProductsWithHighestStock",RetrieveProductsWithHighestStock)

module.exports = productsRouter