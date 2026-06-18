const {Router} = require("express")
const indexRouter = Router()
const {messages, helpers} = require("../db")

//routing
indexRouter.get('/', (req, res, next) => {
    console.log('received index request')
    res.render('index', {
        title: "Mini Messageboard",
        messages: messages,
        helpers: helpers
    })
    //res.send('hello world!')
}) 

module.exports = indexRouter