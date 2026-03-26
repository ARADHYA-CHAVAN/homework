const bcryptjs = require('bcryptjs');
const userModel = require('../model/userModel');
const productModel = require("../model/productModel");

const register = async (req, resp) => {
    try {
        const { username, password } = req.body
        const hashPassword = await bcryptjs.hash(password, 10)
        await userModel.create({ username, password: hashPassword })
        resp.redirect("/login")
    } catch (error) {
        console.log(error);
    }
}

const login = async (req, resp) => {
    try {
        const { username, password } = req.body
        const user = await userModel.findOne({ username })
        console.log(user);
        if (user && await bcryptjs.compare(password,user.password)) {
            req.session.user = user.username
            resp.redirect("/home")
        } else {
            resp.redirect("login")
        }
    } catch (error) {
        console.log(error);
    }
}

const dashboard = async (req, resp) => {
    try {
        const data = await productModel.find()
        resp.render("home",{username:req.session.user, data})
    } catch (error) {
        console.log(error);
    }
}

const logout = (req, resp) => {
    resp.redirect("/login")
}

module.exports = {register,login, dashboard, logout}