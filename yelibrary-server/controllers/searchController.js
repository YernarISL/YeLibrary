const gameService = require('../services/rawgService')
const openLibraryService = require('../services/openLibraryService')

class SearchController {
    async getListGames(req, res, next) {
        const query = req.query.q || '';
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;

        const data = await gameService.searchGames(query, page, limit)

        return res.json(data);
    } 

    async getBooksList(req, res, next) {
        const query = req.query.q || '';

        const data = await openLibraryService.searchBooks(query);
        return res.json(data)
    }
}

module.exports = new SearchController()