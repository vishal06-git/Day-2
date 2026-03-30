const express = require('express') // import express module
const app = express() // server instance created
app.get('/', (req, res) => {
    res.send('Hello World') // send response to client
}
)
app.get("/about", (req, res) => {
    res.send('This is  a about page') // send response to client
}
)
app.get("/home", (req, res) => {
    res.send('This is  a home page') // send response to client
}
)
app.listen(3000, () => {
    console.log('Server is running on port 3000') // log message when server starts
}
)