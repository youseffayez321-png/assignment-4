const { db } = require("../../DB/connectionDB.js");

//==============================create product==============================
createsupplier = async(req,res,next)=> {
    const {name,contactnum} =req.body;
    const query = "insert into suppliers(SupplierName, ContactNumber) values(?,?)"
    try {
        const [supplier] = await db.execute(query,[name,contactnum])
        if(supplier?.affectedRows > 0){
            return res.status(200).json({message:"supplier created"}) 
        }
        res.status(404).json({message:"failed to create"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}
//==============================RetrieveAll suppliers==============================
RetrieveAllsuppliers = async(req,res,next)=> {
    const query = "select * from suppliers"
    try {
        const [supplier] = await db.execute(query)
        if(supplier?.length > 0){
            return res.status(200).json({message:"all suppliers",supplier}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

//==============================RetrieveOne suppliers==============================
updatesupplier = async(req,res,next)=> {
    const {id, name, contactnum} = req.body;
    const query = "update suppliers set SupplierName =?, ContactNumber =? where SupplierID=?"
    try {
        const [supplier] = await db.execute(query,[name, contactnum, id])
        if(supplier?.affectedRows > 0){
            return res.status(200).json({message:"supplier updated"}) 
        }
        res.status(404).json({message:"failed to  update"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}
//==============================delet supplier==============================
deletesupplier = async(req,res,next)=> {
    const {id} = req.body;
    const query = "delete from suppliers where SupplierID=?"
    try {
        const [supplier] = await db.execute(query, [id])
        if(supplier?.affectedRows > 0){
            return res.status(200).json({message:"supplier deleted"}) 
        }
        res.status(404).json({message:"failed to  delete"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}

Retrievesupplier = async(req,res,next)=> {
    const query = `select * from suppliers where SupplierName like "f%"`
    try {
        const [supplier] = await db.execute(query)
        if(supplier?.length > 0){
            return res.status(200).json({message:`all suppliers start with f`,supplier}) 
        }
        res.status(404).json({message:"falid to Retrieve"})
    } catch (error) {
        res.status(404).json({error,message:error.message})
    }
}


module.exports = {
    createsupplier, RetrieveAllsuppliers, updatesupplier, deletesupplier, Retrievesupplier
}