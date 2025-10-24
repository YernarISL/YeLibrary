const {UserLibrary} = require('../models/models')
const ApiError = require('../error/ApiError')

class UserLibraryController {
    async addElementToLibrary(req, res, next) {
        const user_id = req.user_id;
        
        const {api_source, external_id, content_type} = req.body;

        const newLibraryItem = await UserLibrary.create({
            user_id: user_id,
            api_source,
            external_id,
            content_type,
        })
        return res.json({
            message: "Item added to library",
            data: newLibraryItem
        })
    }

    async delete(req, res) {

    }

    async getUserLibrary(req, res, next) {
        const libraryItems = await UserLibrary.findAll()
        return res.json(libraryItems)
    }
}

module.exports = new UserLibraryController()