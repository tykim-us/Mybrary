const express = require("express")
const router = express.Router({mergeParams : true})

// routers basically works from the upside to the downside

router.use(logger)
// using middleware on the top of the routes : affects to all the routes
// using middleware in a router, middleware can also be used in server.js

router.get('/', logger, (req, res) =>{ // using middleware on the individual route, can be used for many times at once
    console.log(req.query.name) // getting information directly from the query string ( requires express.json() )
    res.send('User List')
})

router.get('/new', (req, res) =>{
    res.render('users/new')
})

router.post('/', (req, res) => {
    const isVailid = false

    if (isVailid) {
        users.push({ firstName: req.body.firstName})
        res.redirect(`/users/${users.length-1}`)
    } else {
        console.log('Error')
        res.render('users/new', { firstName: req.body.firstName})
    }
})

router
    .route('/:id')
    .get((req, res) => {
        console.log(req.user)
        res.send(`Get User With ID ${req.params.id}`)
    })
    .put((req, res) => {
        res.send(`Update User With ID ${req.params.id}`)
    })
    .delete((req, res) => {
        res.send(`Delete User With ID ${req.params.id}`)
    })


// the code above is the same as below

// router.get('/:id', (req, res) => {
//     res.send(`Get User With ID ${req.params.id}`)
// })

// router.put('/:id', (req, res) => {
//     res.send(`Update User With ID ${req.params.id}`)
// })

// router.delete('/:id', (req, res) => {
//     res.send(`Delete User With ID ${req.params.id}`)
// })

// param function : this is going to run anytime when it find a param that matches the name you pass in.
// (in this case, the id)
// param function is a sort of middleware

const users = [{name : 'Kyle'}, {name : 'Sally'}]
router.param('id', (req, res, next, id) => {
    req.user = users[id]
    next()  // middleware works like interrupt. so you need to specify the endpoint with next().
})

// middleware : the codes that run between the starting of the request and the ending of the request.
// perfectly fit for the logger or authentification
// every middleware needs req, res, and next
function logger (req, res, next) {
    console.log(req.originalUrl)
    next()  // next() is not equals to return
   
}

module.exports = router