const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    pname: {
        type: String,
        lowercase:true,
        required:true
    },
    pimage: {
        type: String,
        required:true
    },
    price: {
        type: Number,
        required:true
    }
})

const productModel = mongoose.model("product", productSchema)

module.exports = productModel