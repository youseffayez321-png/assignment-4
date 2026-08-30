const { Router } = require("express");
const { createsupplier, RetrieveAllsuppliers, updatesupplier, deletesupplier, Retrievesupplier } = require("./suppliers.service");
const suppliersRouter = Router()
// ======================Create a supplier======================
suppliersRouter.post("/create",createsupplier)
// ======================Retrieve all suppliers======================
suppliersRouter.get("/retrieve",RetrieveAllsuppliers)
// ======================Update a supplier======================
suppliersRouter.patch("/update",updatesupplier)
// ======================Delete a supplier======================
suppliersRouter.delete("/delete",deletesupplier)

suppliersRouter.get("/retrievesupplier",Retrievesupplier)



module.exports = suppliersRouter