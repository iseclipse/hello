const express = require('express')
const app = express()

app.get('/',(req,res) => {
    res.sendFile('./htmlfile/index.html',{root:__dirname})
})

app.get('/home',(req,res) => {
    res.redirect('/')
})

app.use((req,res) =>{
    res.sendFile('./htmlfile/404.html',{root:__dirname})
})

app.listen(3000,'localhost',()=>{
    console.log('Server is running')
})