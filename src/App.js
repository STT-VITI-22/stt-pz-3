import './App.css';
import { getBooks, getListOfRestEndPoint } from './api/anapioficeandfire';
import { useState, useEffect } from "react";

function App() {
    const [books, setBooks] = useState([]);
    const [endpoints, setEndpoints] = useState({});

    useEffect(() => {
        getBooks()
            .then(data => {
                setBooks(data);
            })
            .catch(error => console.error("Error fetching books:", error));

        getListOfRestEndPoint()
            .then(data => {
                setEndpoints(data);
            })
            // .catch(error => console.error("Error fetching endpoints:", error));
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

                <h2>Books</h2>
                <ul className="app-list">
                    {books.map((book, index) => (
                        <li className="app-list-item" key={index}>
                            <b>{book.name}</b>: <span>{book.numberOfPages} pages</span>
                        </li>
                    ))}
                </ul>

                <h2>API Endpoints</h2>
                <ul className="app-list">
                    {Object.keys(endpoints).map((key, index) => (
                        <li className="app-list-item" key={index}>
                            <b>{key}</b>:{" "}
                            <a
                                className="app-link"
                                href={endpoints[key]}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                {endpoints[key]}
                            </a>
                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default App;
