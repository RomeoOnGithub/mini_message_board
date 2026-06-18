const {Router} = require("express")
const {messages, messageIdTally} = require("../db")

const messageRouter = Router()

messageRouter.get('/', (req, res, next) => {
    res.render('form')
})

messageRouter.post('/', (req, res, nex) => {
    const messageUser = req.body.message_user
    const messageText = req.body.message_text
    
    res.post(
        messages.push({ //store the data in an object 
            id: messageIdTally,
            text: messageText.trim(), //trim away whitespace
            user: messageUser,
            added: new Date() 
        }),
        res.redirect('/')
    )

    messageIdTally++ //ideally this would be done via state, and not mutating it directly
})

module.exports = messageRouter