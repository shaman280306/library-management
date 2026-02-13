import React, { useState } from "react";
import "./App.css";

function App() {

  const [books, setBooks] = useState([
    { id: 1, title: "React Basics", author: "Dan Abramov" },
    { id: 2, title: "JavaScript Guide", author: "Brendan Eich" },
    { id: 3, title: "HTML & CSS", author: "Jon Duckett" }
  ]);

  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  // Add Book
  const addBook = () => {

    if(title === "" || author === ""){
      alert("Please enter title and author");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title,
      author: author
    };

    setBooks([...books, newBook]);

    setTitle("");
    setAuthor("");
  };

  // Remove Book
  const removeBook = (id) => {

    setBooks(books.filter(book => book.id !== id));

  };

  // Search Filter
  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="container">

      <h1>Library Management System</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search book..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Add Book Form */}
      <div className="form">

        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <button onClick={addBook}>Add Book</button>

      </div>

      {/* Book List */}
      <div className="book-list">

        {filteredBooks.map(book => (

          <div key={book.id} className="book">

            <div>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>

            <button onClick={() => removeBook(book.id)}>
              Remove
            </button>

          </div>

        ))}

      </div>

    </div>

  );

}

export default App;
