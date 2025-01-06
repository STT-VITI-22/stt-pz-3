const rest = require('rest');
const mime = require('rest/interceptor/mime');

// Configure the request client with MIME handling
const request = rest.wrap(mime);

/**
 * Fetch the list of API endpoints
 * @returns {Promise} Resolves to the list of available API endpoints
 */
const getListOfRestEndPoint = async () => {
    try {
        const response = await request(`https://www.anapioficeandfire.com/api`);
        return response.entity;
    } catch (error) {
        console.error("Error fetching API endpoints:", error);
        throw error;
    }
};

/**
 * Fetch the list of books
 * @returns {Promise} Resolves to the list of books
 */
const getBooks = async () => {
    try {
        const response = await request(`https://www.anapioficeandfire.com/api/books`);
        return response.entity; 
    } catch (error) {
        console.error("Error fetching books:", error);
        throw error;
    }
};

export { getListOfRestEndPoint, getBooks };
