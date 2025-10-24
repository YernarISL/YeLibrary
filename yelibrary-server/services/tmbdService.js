const axios = require('axios');

class TMDBService {
    constructor() {
        this.baseUrl = 'https://api.themoviedb.org/3';
        this.apiKey = process.env.TMDB_API_KEY; // You'll need to set this in your environment variables
    }

    async searchMovies(query) {
        try {
            const response = await axios.get(`${this.baseUrl}/search/movie`, {
                params: {
                    api_key: this.apiKey,
                    query: query,
                    limit: 10
                }
            });

            return response.data.results.map(movie => ({
                id: movie.id,
                title: movie.title,
                type: 'movie',
                director: 'TBD', // Would require additional API call to get director info
                year: new Date(movie.release_date).getFullYear() || 'Unknown',
                cover: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null
            }));
        } catch (error) {
            console.error('TMDB search error:', error);
            return [];
        }
    }
}

module.exports = new TMDBService();
