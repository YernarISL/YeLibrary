const openLibraryService = require('./openLibraryService');
const rawgService = require('./rawgService');
const tmdbService = require('./tmbdService');

class SearchService {
    constructor() {
        this.services = {
            books: openLibraryService,
            games: rawgService,
            movies: tmdbService
        };
    }

    async search(query, type = 'all') {
        try {
            let results = [];

            if (type === 'all' || type === 'books') {
                const books = await this.services.books.searchBooks(query);
                results = results.concat(books);
            }

            if (type === 'all' || type === 'games') {
                const games = await this.services.games.searchGames(query);
                results = results.concat(games);
            }

            if (type === 'all' || type === 'movies') {
                const movies = await this.services.movies.searchMovies(query);
                results = results.concat(movies);
            }

            // Sort results by title for consistency
            return results.sort((a, b) => a.title.localeCompare(b.title));
        } catch (error) {
            console.error('Search error:', error);
            throw error;
        }
    }
}

module.exports = new SearchService();
