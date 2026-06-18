const express = require('express')
const path = require("node:path");
const indexRouter = require('./routers/indexRouter')
const messageRouter = require('./routers/newMessageRouter')
const messagesRouter = require('./routers/messageRouter')

//setup
//  initialise the app and make it go live
const app = express()
app.listen(
    process.env.MAIN_APP_PORT || process.env.BACKUP_APP_PORT,
    (error) => {
        if (error) throw error
        console.log(`Express app, mini_message_board, is listening for requests`);
    }
 )
// template engine configurations
app.set('views', path.join(__dirname, "views"))
app.set("view engine", 'ejs')
//  parse incoming (form?) data into `req.body`
app.use(express.urlencoded({ extended: true }));


//valid routes
app.use("/", indexRouter)
app.use("/new", messageRouter) //rename to messageFormRouter or something
app.use("/message", messagesRouter)

//invalid route (errors)
  //...