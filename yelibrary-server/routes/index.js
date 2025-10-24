const Router = require('express')
const router = new Router()

const userRouter = require('./userRouter')
const userLibraryRouter = require('./userLibraryRouter')
const favouriteRouter = require('./favouriteRouter')
const search = require('./searchRouter')

router.use('/user', userRouter)
router.use('/userLibrary', userLibraryRouter)
router.use('/favourite', favouriteRouter)
router.use('/search', search)

module.exports = router