//'detailed' view of a specific message instance
const {Router} = require("express")
const {messages, helpers} = require("../db")

const messagesRouter = Router() 
messagesRouter.get("/:id", (req, res, next) => {
    const messageId = Number(req.params.id) //url params are always strings, so it's converted here

    console.log('returned specific message', helpers.getMessage(messageId))

    res.render('message', {
        message: helpers.getMessage(messageId)
    })
})

module.exports = messagesRouter