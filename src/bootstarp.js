const express = require("express")
const app = express()
const { connectDB } = require("./DB/connectionDB.js")
const productsRouter = require("./modules/products/products.controller.js")
const suppliersRouter = require("./modules/suppliers/suppliers.controller.js")
const salesRouter = require("./modules/sales/sales.controller.js")
const schemaRouter = require("./modules/schema/schema.controller.js")
const port = 3000
app.use(express.json())
async function bootstrap() {
    await connectDB(app,port)
    // app.use("/",(req,res,next)=>{
    //     res.status(200).json("welcome to the store")
    // })
    app.use("/products",productsRouter)
    app.use("/suppliers",suppliersRouter)
    app.use("/sales",salesRouter)
    app.use("/schema",schemaRouter)



    app.use("{/*demo}", (req, res, next) => {
    res.status(404).json({ message: "url or method is wrong" });
    });
}

module.exports = bootstrap