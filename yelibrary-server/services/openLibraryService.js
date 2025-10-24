const axios = require('axios');

class OpenLibraryService {
    constructor() {
        this.baseUrl = 'https://openlibrary.org';
    }

    async searchBooks(query) {
        try {
            const response = await axios.get(`${this.baseUrl}/search.json`, {
                params: {
                    q: query,
                    limit: 10
                }
            });

            return response.data.docs.map(book => ({
                id: book.key,
                title: book.title,
                type: 'book',
                author: book.author_name ? book.author_name[0] : 'Unknown',
                year: book.first_publish_year || 'Unknown',
                cover: book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : null
            }));
        } catch (error) {
            console.error('OpenLibrary search error:', error);
            return [];
        }
    }
}

module.exports = new OpenLibraryService();
