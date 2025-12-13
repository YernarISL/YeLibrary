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

            return response.data;
        } catch (error) {
            console.error('TMDB search error:', error);
            return [];
        }
    }
}

module.exports = new TMDBService();
