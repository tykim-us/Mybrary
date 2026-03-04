const express = require('express')
const app = express()

app.set('view engine', 'ejs')

// rendering a dynamic page
// app.get('/', (req, res) => {
//     // console.log("Homepage")
//     res.render("index", {text: 'world'}) 
// })

// rendering a static page
// the default name of the static folder is 'public'
// 'public' folder also can contain css and js files
// static pages can be routed without routes or routers
app.use(express.static('public'))   // express.static() is also a sort of middleware.

app.use(express.urlencoded({ extended : true})) // a middleware that enables accessing information comming from forms in view templates

app.use(express.json()) // a middleware that enables using json requests

const userRouter = require('./routes/users')
// const postRouter = require('./routes/posts')

app.use('/users', userRouter)
// app.use('/posts', postRouter)

app.listen(3000)

