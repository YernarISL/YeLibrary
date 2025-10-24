const Router = require('express')
const router = new Router()
const userLibraryController = require('../controllers/userLibraryController')

router.post('/', userLibraryController.addElementToLibrary)

router.delete('/', userLibraryController.delete)

router.get('/', userLibraryController.getUserLibrary)

module.exports = router