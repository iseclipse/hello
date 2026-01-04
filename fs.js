const fs = require('fs')
//console.log(fs)

/*fs.readFile('./test.txt',(err,data) => {
    if(!err){
        console.log(data.toString())
    }
})*/


/*fs.writeFile('./doubletest.txt','Bye',(err,data) => {
    if(!err){
        console.log(data)
    }
})*/

/*fs.writeFile('./test.html',
    '<style>h1{color:red;}</style><h1>Hello World</h1>',
    (err,data)=>{
    if(err){
        console.log(err)

    }else{
        console.log(data)
    }
})*/

/*if(fs.existsSync('./tests.html')){
    fs.unlink('./tests.html',(err,data)=>{
        if(err){
            console.log(err)
        }else{
            console.log('delete file successfully')
        }
    })
}else{
    fs.writeFile('./tests.html','<h1>Bye World</h1>',(err,data) => {
        if(err){
            console.log(err)
        }else{
            console.log(data)
        }
    })
}*/

/*if(fs.existsSync('./new-folder')){
    fs.rmdir('./new-folder',(err) => {
        if(err){
            console.log(err)
        }
        console.log('file deleted')
    })
}else{
    fs.mkdir('./new-folder',(err) => {
        if(err){
            console.log(err)
        }
        console.log('file created')
    })
}*/

