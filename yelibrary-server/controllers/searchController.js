const gameService = require("../services/rawgService");
const openLibraryService = require("../services/openLibraryService");

class SearchController {
  async getListGames(req, res, next) {
    const query = req.query.q || "";
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const data = await gameService.searchGames(query, page, limit);

    return res.json(data);
  }

  async getGameDetails(req, res, next) {
    const id = req.query.q;
    const data = await gameService.getGameDetails(id);
    return res.json(data);
  }

  async getBooksList(req, res, next) {
    const query = req.query.q || "";
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 16;
    const data = await openLibraryService.searchBooks(query, page, limit);
    return res.json(data);
  }

  async getBookById(req, res, next) {
    const bookKey = req.query.q || "";
    const data = await openLibraryService.getBookById(bookKey);
    return res.json(data);
  }

  async getTrendingBookList(req, res, next) {
    const query = req.query.q || "";
    const data = await openLibraryService.searchTrendingNowBooks(query);
    return res.json(data);
  }

  async getBookCover(req, res, next) {
    const coverId = req.query.query || req.query.q;
    const imageResult = await openLibraryService.getBookCover(coverId);
    if (!imageResult || !imageResult.data) {
      return res.status(404).send("Cover image not found or failed to load.");
    }
    res.setHeader("Content-Type", imageResult.contentType);
    res.setHeader("Content-Disposition", "inline");
    res.setHeader("Content-Length", imageResult.data.length);
    return res.send(imageResult.data);
  }
}

module.exports = new SearchController();
