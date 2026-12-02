/* eslint-env jest */
import {getProduct} from './productApi';

const mockProduct = {id: 1, name: 'Laptop', price: 25000};

describe('#getProduct(id)', () => {
    beforeEach(() => {
        // Замінюємо реальний fetch() на jest.fn()
        global.fetch = jest.fn();
    });

    afterEach(() => {
        // Очищаємо mocks після кожного тесту
        jest.clearAllMocks();
        jest.resetAllMocks();
        delete global.fetch;
    });

    it('should return product JSON when status is 200', async () => {
        fetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: jest.fn().mockResolvedValue(mockProduct),
        });

        const product = await getProduct(1);

        expect(product).toEqual(mockProduct);
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledWith('/api/products/1');
    });

    it('should throw an error when status is 404', async () => {
        const json = jest.fn();
        fetch.mockResolvedValue({
            ok: false,
            status: 404,
            json,
        });

        await expect(getProduct(999)).rejects.toThrow('HTTP error: 404');
        expect(json).not.toHaveBeenCalled();
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledWith('/api/products/999');
    });

    it('should throw an error on network failure (mockRejectedValue)', async () => {
        fetch.mockRejectedValue(new Error('Network error'));

        await expect(getProduct(1)).rejects.toThrow('Network error');
        expect(fetch).toHaveBeenCalledTimes(1);
        expect(fetch).toHaveBeenCalledWith('/api/products/1');
    });

    it('should call correct URL for each id and count calls', async () => {
        fetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: () => Promise.resolve(mockProduct),
        });

        await getProduct(5);
        await getProduct(42);

        expect(fetch).toHaveBeenCalledTimes(2);
        expect(fetch).toHaveBeenNthCalledWith(1, '/api/products/5');
        expect(fetch).toHaveBeenNthCalledWith(2, '/api/products/42');
    });
});
