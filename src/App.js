import { useState } from 'react';
import BookCreate from './BookCreate';
import BookList from './BookList';
import './App.css';
function App() {
  const [books, setBooks] = useState([
    {id :1, title: 'Javascript'},
    {id :2, title: 'React'},
  ]);
  const createBook = (title) => {
    const updatedBooks = [...books, { id: Math.random(), title }];
    setBooks(updatedBooks);
  };
 const deleteBookById = (id) => {
  const updatedBooks = books.filter((book) => book.id !== id);
  setBooks(updatedBooks);
 };
 const editBookById = (id, newTitle) => {
  const updatedBooks = books.map((book) => {
    if (book.id === id) {
      return { ...book, title: newTitle };
    }
    return book;
  });
  setBooks(updatedBooks);
 };
  return (
    <div className="app">
      <h1>Reading List</h1>
      <BookList books={books} onDelete={deleteBookById} onEdit={editBookById} />
      <BookCreate onCreate={createBook} />
    </div>
  );
}
export default App;
