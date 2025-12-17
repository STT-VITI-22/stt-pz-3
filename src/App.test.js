import {render, screen} from '@testing-library/react';
import renderer from "react-test-renderer";
import App from './App';

test('API повертає статус 200 и JSON', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books/3');
  expect(res.status).toBe(200);

  const contentType = res.headers.get('content-type');
  expect(contentType).toMatch(/json/);
});

test('Відповідь містить корректні поля книги', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books/3');
  const data = await res.json();

  expect(typeof data.name).toBe('string');
  expect(Array.isArray(data.authors)).toBe(true);
  expect(data.isbn).toMatch(/\d{3}-\d+/);
  expect(typeof data.numberOfPages).toBe('number')
});

test('Книга має корректні значення ("A Storm of Swords")', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books/3');
  const data = await res.json();

  expect(data.name).toBe('A Storm of Swords');
  expect(data.authors).toContain('George R. R. Martin');
  expect(data.publisher).toBe('Bantam Books');
});

test('Книга містить список персонажів', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books/3');
  const data = await res.json();

  expect(Array.isArray(data.characters)).toBe(true);
  expect(data.characters.length).toBeGreaterThan(0);
  expect(data.characters[0]).toMatch(/^https:\/\/(www\.)?anapioficeandfire\.com\/api\/characters\/\d+$/);
});

test('Повертає 404 для неіснуючої книги', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books/99999');
  expect(res.status).toBe(404);
});

test('API повертає статус 200 і JSON', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses/1');
  expect(res.status).toBe(200);

  const contentType = res.headers.get('content-type'); 
  expect(contentType).toMatch(/json/);
});

test('Відповідь містить коректні поля дому', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses/1');
  const data = await res.json();

  expect(typeof data.name).toBe('string');
  expect(typeof data.region).toBe('string');
  expect(typeof data.words).toBe('string');
  expect(Array.isArray(data.titles)).toBe(true);
  expect(Array.isArray(data.seats)).toBe(true);
});

test('Назва дому правильна — "House Allyrion of Godsgrace"', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses/2');
  const data = await res.json();

  expect(data.name).toBe('House Allyrion of Godsgrace');
  expect(data.region).toBe('Dorne');
});

test('Дім має валідні посилання на лорда та герб', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses/2');
  const data = await res.json();

  if (data.currentLord && data.currentLord.trim() !== '') {
    expect(data.currentLord).toMatch(/^https:\/\/(www\.)?anapioficeandfire\.com\/api\/characters\/\d+$/);
  }

  expect(typeof data.coatOfArms).toBe('string');
  expect(data.coatOfArms.length).toBeGreaterThan(0);
});

test('Повертає 404 для неіснуючого дому', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses/99999'); 
  expect(res.status).toBe(404);
});

test('API повертає список книг, і список не порожній', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/books');
  expect(res.status).toBe(200);

  const books = await res.json();
  expect(Array.isArray(books)).toBe(true);
  expect(books.length).toBeGreaterThan(0);
  expect(typeof books[0].name).toBe('string'); 
});

test('Персонаж має коректні дані ("Jon Snow")', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/characters/583');
  expect(res.status).toBe(200);
  
  const data = await res.json();

  expect(data.name).toBe('Jon Snow');
  expect(data.gender).toBe('Male');
  
  expect(Array.isArray(data.titles)).toBe(true);
  expect(data.titles).toContain('Lord Commander of the Night\'s Watch');
});

test('API підтримує фільтрацію домів за регіоном "Dorne"', async () => {
  const res = await fetch('https://www.anapioficeandfire.com/api/houses?region=Dorne');
  expect(res.status).toBe(200);

  const houses = await res.json();
  expect(Array.isArray(houses)).toBe(true);
  expect(houses.length).toBeGreaterThan(0);
  
  houses.forEach(house => {
    expect(house.region).toBe('Dorne');
  });
});