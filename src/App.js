import { useState, useEffect } from 'react';
import { getBooks, getListOfRestEndPoint } from './api/anapioficeandfire'; // Імпортуємо функції

function App() {
  const [list, setList] = useState({});
  const [endpoints, setEndpoints] = useState({});

  useEffect(() => {
    console.log('getBooks:', getBooks);  // Перевіряємо, що є з getBooks
    if (getBooks) {
      getBooks()
        .then((data) => setList(data.entity))
        .catch((error) => console.error('Error fetching books:', error));
    } else {
      console.error('getBooks is undefined');
    }

    console.log('getListOfRestEndPoint:', getListOfRestEndPoint);  // Перевіряємо, що є з getListOfRestEndPoint
    if (getListOfRestEndPoint) {
      getListOfRestEndPoint()
        .then((data) => setEndpoints(data.entity))
        .catch((error) => console.error('Error fetching endpoints:', error));
    } else {
      console.error('getListOfRestEndPoint is undefined');
    }
  }, []);

  return (
    <div className="app">
      <section className="app-main">
        <h1>
          <a
            className="app-link"
            href="https://www.anapioficeandfire.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn An API of Ice And Fire
          </a>
        </h1>
        <ul className="app-list">
          {Object.keys(list).map((key) => (
            <li className="app-list-item" key={key}>
              <b>{key}</b>:
              <a
                className="app-link"
                href={list[key]}
                target="_blank"
                rel="noopener noreferrer"
              >
                {list[key]}
              </a>
            </li>
          ))}
        </ul>
        <h2>Additional Endpoints</h2>
        <ul>
          {Object.keys(endpoints).map((key) => (
            <li key={key}>
              <b>{key}</b>: {endpoints[key]}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;
