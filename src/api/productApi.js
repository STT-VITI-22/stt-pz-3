/**
 * Отримує товар з /api/products/:id та повертає JSON-дані.
 * Кидає помилку, якщо сервер відповів не 2xx статусом.
 * Мережеві помилки (fetch rejected) пробрасуються далі як є.
 */
const getProduct = async (id) => {
    const response = await fetch(`/api/products/${id}`);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }

    return response.json();
};

export {getProduct};
