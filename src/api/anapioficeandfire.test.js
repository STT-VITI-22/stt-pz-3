/* eslint-env jest */

const apiIceAndFire = require('./anapioficeandfire');
const resp = require('../__mocksData__/api.json');
const houseAllyrionData = require('../__mocksData__/houseAllyrion.json');
const bookData = require('../__mocksData__/book3.json');
const housesData = require('../__mocksData__/houses.json');

// Mock the `getListOfRestEndPoint` and `getBooks` functions
jest.mock('./anapioficeandfire', () => {
    const originalModule = jest.requireActual('./anapioficeandfire');
    return {
        __esModule: true,
        ...originalModule,
        getListOfRestEndPoint: jest.fn(),
        getBooks: jest.fn(),
    };
});

describe('#getBooks() using Promises', () => {
    it('should load books data', () => {
        apiIceAndFire.getListOfRestEndPoint.mockImplementationOnce(() =>
            Promise.resolve({ entity: resp })
        );

        return apiIceAndFire.getListOfRestEndPoint()
            .then(data => {
                expect(data.entity.books).toBeDefined();
                expect(data.entity.books).toEqual('https://www.anapioficeandfire.com/api/books');
                expect(data.entity.houses).toBeDefined();
                expect(data.entity.houses).toEqual('https://www.anapioficeandfire.com/api/houses');
            });
    });

    it('should load book data for /books/3', () => {
        apiIceAndFire.getBooks.mockImplementationOnce(() =>
            Promise.resolve({ entity: bookData })
        );

        return apiIceAndFire.getBooks()
            .then(data => {
                expect(data.entity).toBeDefined();
                expect(data.entity.name).toEqual("A Storm of Swords");
                expect(data.entity.numberOfPages).toEqual(973);
                expect(data.entity.publisher).toEqual("Bantam Books");
            });
    });
});

describe('#getHouseAllyrion() using Promises', () => {
    it('should load data for House Allyrion of Godsgrace', () => {
        apiIceAndFire.getListOfRestEndPoint.mockImplementationOnce(() =>
            Promise.resolve({ entity: houseAllyrionData })
        );

        return apiIceAndFire.getListOfRestEndPoint()
            .then(data => {
                expect(data.entity).toBeDefined();
                expect(data.entity.name).toEqual("House Allyrion of Godsgrace");
                expect(data.entity.region).toEqual("Dorne");
                expect(data.entity.words).toEqual("No Foe May Pass");
            });
    });

    it('should load house data for /houses', () => {
        apiIceAndFire.getListOfRestEndPoint.mockImplementationOnce(() =>
            Promise.resolve({ entity: housesData })
        );

        return apiIceAndFire.getListOfRestEndPoint()
            .then(data => {
                expect(data.entity.length).toBe(2);
                expect(data.entity[0].name).toEqual("House Algood");
                expect(data.entity[1].name).toEqual("House Allyrion of Godsgrace");
            });
    });
});
