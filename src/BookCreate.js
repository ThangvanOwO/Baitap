import {useState} from "react";
function BookCreate({onCreate}) {
    const [title, setTitle] = useState('');
    const handleSubmit = (event) => {        event.preventDefault();
        onCreate(title);
        setTitle('');
    };
    return (
        <div className="book-create">
            <h3>Add a Book</h3>
            <form onSubmit={handleSubmit}>
                <label>Title</label>
                <input value={title} onChange={(e) => setTitle(e.target.value)} />
                <button type="submit">Create</button>
            </form>
        </div>
    );
}  

export default BookCreate;