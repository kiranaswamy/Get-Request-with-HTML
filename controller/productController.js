const path = require('path');

const  getProduct = (req,res)=>{
    res.sendFile(path.join(__dirname, '../view/product.html'));
}


const getallProductsById = (req,res)=>{
    const {id} = req.params;
    res.send(`Fetching product with ID: ${id}`)
}

const postProduct = (req,res)=>{
      res.send(`Adding a new product`)
}

const putProduct = (req,res)=>{
      res.send(`Updating a product`)
}

const deleteProduct = (req,res)=>{
      res.send(`Deleting a product`)
}

module.exports = {getProduct,postProduct,getallProductsById}