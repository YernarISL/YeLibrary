const Router = require('express')
const router = new Router()
const searchController = require('../controllers/searchController')

router.get('/games', searchController.getListGames)
router.get('/books', searchController.getBooksList)
router.get('/trendingBooks', searchController.getTrendingBookList)
router.get('/bookCover', searchController.getBookCover)
router.get('/game', searchController.getGameDetails)
router.get('/book', searchController.getBookById)

module.exports = router;
