const { Router } = require("express");
const { addColumn, removeColumn, updateProductName, updateContactNum } = require("./schema.service");
const schemaRouter=Router()

// ======================add column======================
schemaRouter.post("/add",addColumn)
// ======================remove column======================
schemaRouter.delete("/delete",removeColumn)

schemaRouter.patch("/updateContactNum", updateContactNum)

schemaRouter.patch("/updateProductName", updateProductName)

module.exports = schemaRouter