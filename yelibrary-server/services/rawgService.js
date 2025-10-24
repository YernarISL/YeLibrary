const axios = require("axios");

const GAME_API_URL = process.env.GAME_API_URL;
const GAME_API_KEY = process.env.GAME_API_KEY;

class GameService {
    constructor() {
        this.baseURL = GAME_API_URL;
        this.apiKey = GAME_API_KEY; 
    }

    async searchGames(query, page = 1, limit = 20) {
        const response = await axios.get(`${this.baseURL}/games`, {
            params: {
                key: this.apiKey,
                page: page,
                search: query,
                page_size: limit,
            }
        })
        
        return response.data;
    }

    async getGameDetails(externalId) {
        const response = await axios.get(`${this.baseURL}/games/${externalId}`, {
            params: { key: this.apiKey }
        });
        return response.data;
    }
}

module.exports = new GameService();
