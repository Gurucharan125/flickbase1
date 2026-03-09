const express = require('express');
const router = express.Router();


const authRouter = require('./auth.route')
const userRouter = require('./users.route')
const articleRouter = require('./articles.route')

const routeIndex = [
    {
        path: '/auth',
        route: authRouter
    },
    {
        path: '/users',
        route: userRouter
    },
    {
        path: '/articles',
        route: articleRouter
    }
]

routeIndex.forEach((route) => {
    router.use(route.path, route.route)
})

module.exports = router
