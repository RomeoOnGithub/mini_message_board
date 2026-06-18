//mock db
const messages = [
  {
    id: 0,
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    id: 1,
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];

//helpers
//  for message page
function getMessage(id) {
    console.log('received id', id)
    return messages.find(message => message.id === id)
}
//  for index page
const maxTextLengthForPreview = 25
function isTextTooLong(messageText) {
    return messageText.length > maxTextLengthForPreview //returns boolean
}
function truncatedText(messageText) {
    return messageText.slice(0, maxTextLengthForPreview)
}
 
module.exports = {
    messages,
    messageIdTally: 2, //start at 2, given the two hardcoded exemplar instances
    helpers: {
        getMessage,
        isTextTooLong,
        truncatedText
    }
}