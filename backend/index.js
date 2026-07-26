const express = require('express');
require("dotenv").config();
const app = express()
const port = process.env.PORT

app.get('/', (req, res) => {
  res.send('mithlesh')
})
app.get('/mythish',(req,res)=>{
    res.send('mythish means mithlesh')
})
app.get('/login',(req,res)=>{
  res.send('<h1>please login in our app</h2>')
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})