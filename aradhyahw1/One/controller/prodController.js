const productModel = require("../model/productModel");

const addProduct = async(req, resp) => {
    try {
        const { pname, pimage, price } = req.body;
        await productModel.create({ pname, pimage, price })
        resp.redirect("/home")
    } catch (error) {
        console.log(error);
    }
}

const deleteProduct = async (req, resp) => {
    try {
        await productModel.findByIdAndDelete(req.params.id)
        resp.redirect("/home")
    } catch (error) {
        console.log(error);
    }
}

const findProduct = async (req, resp) => {
    try {
        const data= await productModel.findById(req.params.id)
        resp.render("edit", {data})
    } catch (error) {
        console.log(error);
    }
}

const updateProduct = async (req, resp) => {
    try {
        await productModel.findByIdAndUpdate(req.params.id, req.body)
        resp.redirect("/home")
    } catch (error) {
        console.log(error);
        
    }
}

module.exports = {addProduct, deleteProduct, updateProduct, findProduct}