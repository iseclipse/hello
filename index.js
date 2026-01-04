
const express = require('express')
const app = express()
let morgan = require('morgan')
let mogoose = require('mongoose')
const expressLayouts = require('express-ejs-layouts');
let blogs = require('./docs/model/schema')


app.set('view engine','ejs')
app.use(expressLayouts);
app.set('views', './htmlfile')
//app.set("layout extractScripts", true)
app.set("layout", "layouts/default")

let url = 'mongodb://127.0.0.1:27017/mongodbtest'


/*let logger = () => (req,res,next) => {
    console.log(req.originalUrl,req.method)
    next()
}

app.use(logger('dev'))*/

/*app.use((req,res,next) => {
    console.log('first middleware is running')
    next()
})*/

app.use(morgan('dev'))
app.use(express.static('./public'))

mogoose.connect(url).then(()=>{
    console.log('connected to database')
    app.listen(3000,'localhost',()=>{
    console.log('Server is running')
})
}).catch((e) => {
    console.log(e)
})

app.get('/add-blog',async(req,res) => {
    let Blogs = new blogs({
        name:"eclipse",
        age:23
    })
    await Blogs.save()
    res.send('blog saved')
})

app.get('/id',async(req,res) => {
    /*let arr = [
        {title:1},
        {title:2}
    ]*/
    /*let name = 'ye win ko'
    res.render('index',{
        arr,
        names:name
    })*/
   let Blog = await blogs.findById('68ee81b50ee0d095ac463391')
   //res.json(Blog)

   res.render('index',{
        Blog
    })
})

app.get('/',async(req,res) => {
    /*let arr = [
        {title:1},
        {title:2}
    ]*/
    /*let name = 'ye win ko'
    res.render('index',{
        arr,
        names:name
    })*/
   let Blog = await blogs.find().sort({createdAt:-1})
   console.log(Blog)

   res.render('index',{
        Blog
    })
})


app.get('/about',(req,res) => {
    res.render('about')
})


app.get('/about-us',(req,res) => {
    res.redirect('/about')
})

app.use((req,res) =>{
    res.status(404)
    res.render('404')
})

/*app.listen(3000,'localhost',()=>{
    console.log('Server is running')
})*/