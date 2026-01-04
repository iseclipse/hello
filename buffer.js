const { checkPrimeSync } = require('crypto')
const fs = require('fs')
const readST = fs.createReadStream('./docs/text.txt')

/*readST.on('data',function(data){
    console.log(data.toString())
    console.log('----chunk-------')
    
})*/

const createSt = fs.createWriteStream('./docs/texts.txt')
readST.on('data',function(data){
    createSt.write(data.toString())
    createSt.write('------------- chunk -------------')
    
})