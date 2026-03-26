const express = require('express');
const { connectDB } = require("./db");
const router = require('./router/userRouter');
const prouter = require('./router/prodRouter');
const session = require('express-session');
const methodOverride = require('method-override');
const app = express()

connectDB()
app.set("view engine", "ejs")
app.use(session({
    secret: "temp",
    resave: false,
    saveUninitialized: false
}
)
)
app.use(methodOverride("_method"))
app.use(express.urlencoded({ extended: true }))

app.use("/", router)
app.use("/",prouter)

app.listen(4000, () => {
    console.log("running...")
})