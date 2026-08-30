const { db } = require("../../DB/connectionDB")


// ======================add Column======================
addColumn = async (req,res,next)=>{
    const query = "ALTER TABLE products ADD COLUMN Category varchar(200)"
    try {
        await db.execute(query);
        res.status(200).json({message:"Category added"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}
// ======================remove Column======================
removeColumn = async (req,res,next)=>{
    const query = "ALTER TABLE products drop COLUMN Category"
    try {
        await db.execute(query);
        res.status(200).json({message:"Category deleted"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

// ======================change contact number======================
updateContactNum = async (req,res,next)=>{
    const query = "ALTER TABLE suppliers MODIFY ContactNumber varchar(15)"
    try {
        await db.execute(query);
        res.status(200).json({message:"ContactNumber changed"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

updateProductName = async (req,res,next)=>{
    const query = "ALTER TABLE products MODIFY ProductName varchar(200) not null;"
    try {
        await db.execute(query);
        res.status(200).json({message:"ProductName changed"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

module.exports = {
    addColumn, removeColumn, updateContactNum, updateProductName
}