export const getBooks = jest.fn(() =>
    Promise.resolve({
      entity: {
        "A Game of Thrones": "https://www.anapioficeandfire.com/api/books/1",
        "A Clash of Kings": "https://www.anapioficeandfire.com/api/books/2",
      },
    })
  );
  
  export const getListOfRestEndPoint = jest.fn(() =>
    Promise.resolve({
      entity: {
        books: "https://www.anapioficeandfire.com/api/books",
        characters: "https://www.anapioficeandfire.com/api/characters",
        houses: "https://www.anapioficeandfire.com/api/houses",
      },
    })
  );
  