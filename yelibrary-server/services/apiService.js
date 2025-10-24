const axios = require('axios')

class ApiService {
    constructor (baseURL, apiKey) {
        this.client = axios.create({
            baseURL,
            timeout: 5000,
            headers: {'Authorization': `Baerer ${apiKey}`}
        })
    }

   
}

module.exports = ApiService