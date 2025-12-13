const axios = require("axios");

class OpenLibraryService {
  constructor() {
    this.baseUrl = "https://openlibrary.org";
  }

  async searchBooks(query, page = 1, limit = 16) {
    try {
      const offset = (page - 1) * limit;
      const response = await axios.get(`${this.baseUrl}/search.json?`, {
        params: {
          q: query,
          limit: 16,
          offset,
        },
      });
      const data = response.data;
      const MAX_PAGES = 50;
      const totalPages = Math.ceil(data.numFound / limit);
      const cappedPages = Math.min(totalPages, MAX_PAGES);
      return {
        books: data.docs,
        totalCount: data.numFound,
        page,
        limit,
        totalPages: cappedPages,
      };
    } catch (error) {
      console.error("OpenLibrary search error:", error);

      return {
        books: [],
        totalCount: 0,
        page: 1,
        limit,
        totalPages: 1,
      };
    }
  }

  async searchTrendingNowBooks(query) {
    try {
      const response = await axios.get(`${this.baseUrl}/trending/now.json?`, {
        params: {
          q: query,
          limit: 16,
        },
      });
      return response.data;
    } catch (error) {
      console.error("OpenLibrary search error:", error.message);
      return [];
    }
  }

  async getBookById(bookKey) {
    const response = await axios.get(`${this.baseUrl}/works/${bookKey}.json?`)
    return response.data;
  }

  async getBookCover(coverId) {
    try {
      const response = await axios.get(
        `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`,
        {
          responseType: "arraybuffer",
        }
      );

      return {
        data: response.data,
        contentType: response.headers["content-type"],
      };
    } catch (error) {
      console.error("Error fetching book cover:", error.message);
      return null;
    }
  }
}

module.exports = new OpenLibraryService();
