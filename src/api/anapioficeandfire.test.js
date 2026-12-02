/* eslint-env jest */

// Мокаємо HTTP-клієнт `rest`, щоб реальні функції модуля API
// виконувались, але без мережевих запитів.
jest.mock('rest', () => {
    const client = jest.fn();
    return {wrap: jest.fn(() => client), __client: client};
});
jest.mock('rest/interceptor/mime', () => jest.fn());

const {__client: request} = require('rest');
const apiIceAndFire = require('./anapioficeandfire');
const apiMock = require('../__mocksData__/api.json');
const bookMock = require('../__mocksData__/book3.json');
const housesMock = require('../__mocksData__/houses.json');
const allyrionMock = require('../__mocksData__/houseAllyrion.json');

const BASE_URL = 'https://www.anapioficeandfire.com/api';

const respondWith = (entity, code = 200) =>
    request.mockResolvedValueOnce({status: {code}, entity});

afterEach(() => {
    jest.clearAllMocks();
});

describe('#getListOfRestEndPoint()', () => {
    it('should load list of endpoints', async () => {
        respondWith(apiMock);

        const data = await apiIceAndFire.getListOfRestEndPoint();

        expect(request).toHaveBeenCalledTimes(1);
        expect(request).toHaveBeenCalledWith(BASE_URL);
        expect(data.entity.books).toEqual(`${BASE_URL}/books`);
        expect(data.entity.houses).toEqual(`${BASE_URL}/houses`);
    });
});

describe('#getBook(3) — /api/books/3', () => {
    it('should request correct URL', async () => {
        respondWith(bookMock);

        await apiIceAndFire.getBook(3);

        expect(request).toHaveBeenCalledTimes(1);
        expect(request).toHaveBeenCalledWith(`${BASE_URL}/books/3`);
    });

    it('should return "A Storm of Swords" data', async () => {
        respondWith(bookMock);

        const {status, entity} = await apiIceAndFire.getBook(3);

        expect(status.code).toBe(200);
        expect(entity).toEqual(bookMock);
        expect(entity).toMatchObject({
            url: `${BASE_URL}/books/3`,
            name: 'A Storm of Swords',
            isbn: '978-0553106633',
            authors: ['George R. R. Martin'],
            numberOfPages: 992,
            publisher: 'Bantam Books',
            released: '2000-10-31T00:00:00',
        });
        expect(Array.isArray(entity.characters)).toBe(true);
        expect(Array.isArray(entity.povCharacters)).toBe(true);
    });

    it('should propagate 404 response', async () => {
        respondWith({}, 404);

        const {status} = await apiIceAndFire.getBook(9999);

        expect(status.code).toBe(404);
        expect(request).toHaveBeenCalledWith(`${BASE_URL}/books/9999`);
    });

    it('should reject on network error', async () => {
        request.mockRejectedValueOnce(new Error('Network error'));

        await expect(apiIceAndFire.getBook(3)).rejects.toThrow('Network error');
    });
});

describe('#getHouses() — /api/houses', () => {
    it('should request correct URL', async () => {
        respondWith(housesMock);

        await apiIceAndFire.getHouses();

        expect(request).toHaveBeenCalledTimes(1);
        expect(request).toHaveBeenCalledWith(`${BASE_URL}/houses`);
    });

    it('should return list of houses', async () => {
        respondWith(housesMock);

        const {status, entity} = await apiIceAndFire.getHouses();

        expect(status.code).toBe(200);
        expect(entity).toHaveLength(10);
        entity.forEach(house => {
            expect(house).toHaveProperty('url');
            expect(house).toHaveProperty('name');
            expect(house).toHaveProperty('region');
        });
        expect(entity.map(h => h.name)).toContain('House Allyrion of Godsgrace');
    });
});

describe("#getHouseByName('House Allyrion of Godsgrace')", () => {
    const NAME = 'House Allyrion of Godsgrace';

    it('should request URL with encoded name', async () => {
        respondWith([allyrionMock]);

        await apiIceAndFire.getHouseByName(NAME);

        expect(request).toHaveBeenCalledTimes(1);
        expect(request).toHaveBeenCalledWith(
            `${BASE_URL}/houses?name=House%20Allyrion%20of%20Godsgrace`
        );
    });

    it('should return House Allyrion data', async () => {
        respondWith([allyrionMock]);

        const {entity} = await apiIceAndFire.getHouseByName(NAME);

        expect(entity).toHaveLength(1);
        expect(entity[0]).toMatchObject({
            url: `${BASE_URL}/houses/2`,
            name: NAME,
            region: 'Dorne',
            coatOfArms: 'Gyronny Gules and Sable, a hand couped Or',
            words: 'No Foe May Pass',
            seats: ['Godsgrace'],
        });
        expect(entity[0].swornMembers).toHaveLength(4);
    });

    it('should return empty list for unknown house', async () => {
        respondWith([]);

        const {entity} = await apiIceAndFire.getHouseByName('House Unknown');

        expect(entity).toEqual([]);
    });
});
