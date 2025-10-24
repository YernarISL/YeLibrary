const Router = require('express')
const router = new Router()
const favourite = require('../controllers/favouritesController')

router.post('/', favourite.add)
router.delete('/', favourite.delete)
router.get('/', favourite.getAll)

module.exports = router