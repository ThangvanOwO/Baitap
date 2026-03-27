import {useState} from 'react';
import BookEdit from './BookEdit';
function BookShow({book, onDelete, onEdit}) {
    const [showEdit, setShowEdit] = useState(false);
    const handleDeleteClick = () => {        
    onDelete(book.id);}
    const handleEditClick = () => {
        setShowEdit(!showEdit);
    };
    const handleSubmit = (id, newTitle) => {
        setShowEdit(false);
        onEdit(id, newTitle);
    }; 

    let content = <h3>{book.title}</h3>;
    if (showEdit) {
        content = <BookEdit book={book} onSubmit={handleSubmit} />;
    }
    return (
        <div className="book-show">
            {content}
            <div>
                <button onClick={handleEditClick}>{showEdit ? 'Cancel' : 'Edit'}</button>
                <button onClick={handleDeleteClick}>Delete</button>
            </div>
        </div>
    );
}   
export default BookShow;