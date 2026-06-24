import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../UserContext';

const AddBookmark = () => {

    const [formData, setFormData] = useState({ url: '', title: '' });

    const navigate = useNavigate();

    const onTextChange = e => {
        const copy = { ...formData };
        copy[e.target.name] = e.target.value;
        setFormData(copy);
    }

    const onFormSubmit = async e => {
        e.preventDefault();
        await axios.post('/api/bookmark/addbookmark', formData);
        navigate('/mybookmarks');
    }



    const { user } = useUser();
    return (<>
        <div className="row" style={{ minHeight: "80vh", display: "flex", alignItems: "center" }}>
            <div className="col-md-6 offset-md-3 bg-primary-subtle p-4 rounded shadow">
                <h3>Add Bookmark for {user.FirstName} {user.LastName}</h3>
                <form onSubmit={onFormSubmit}>
                    <input onChange={onTextChange} value={formData.title} type="text" name="title" placeholder="Title" className="form-control" />
                    <br />
                    <input onChange={onTextChange} value={formData.url} type="text" name="url" placeholder="Url" className="form-control" />
                    <br />
                    <button className="btn btn-primary">Add To Bookmarks</button>
                </form>
            </div>
        </div>
    </>)
}


export default AddBookmark;