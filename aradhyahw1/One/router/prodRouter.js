const express = require('express');
const { addProduct, deleteProduct, updateProduct, findProduct } = require('../controller/prodController');

const prouter = express.Router()

prouter.get("/add", (req, resp) => {
    resp.render("add")
})
prouter.post("/add", addProduct)

prouter.delete("/delete/:id", deleteProduct)
prouter.get("/update/:id",findProduct)
prouter.patch("/update/:id",updateProduct)

module.exports = prouter