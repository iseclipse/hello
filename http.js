

const http = require('http')
const fs = require('fs')

const server = http.createServer((req,res) => {
    let filename ;
    switch (req.url){
        case '/': 
            console.log('home page')
            filename = 'index.html'
            res.statusCode = 200;
            break;
        
        case '/about': 
            filename = 'about.html'
            res.statusCode = 200;
            break;

        case '/contact-us': 
            res.statusCode = 301;
            res.setHeader('Location','/contact')
            break;

        case '/contact': 
            filename = 'contact.html'
            res.statusCode = 200;
            break;
    
        default:
            filename = '404.html'
            res.statusCode = 200;
            break;
    }
    res.setHeader('Content-type','text/html')
    fs.readFile(`./htmlfile/${filename}`,(err,data) => {
        if(err){
            console.log(err)
            res.end()
        }else{
            res.write(data)
            res.end()
        }
    })
    
})

server.listen(3000,'localhost',() =>{
    console.log('server is running at port 3000')
})
