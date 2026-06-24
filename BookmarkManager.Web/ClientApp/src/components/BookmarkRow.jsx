import { useState } from 'react';
import axios from 'axios';

const BookmarkRow = ({ bookmark, reload }) => {

    const [editTitle, setEditTitle] = useState(bookmark.title);
    const [editMode, setEditMode] = useState(false);

    const onEditClick = () => {
        setEditMode(true);
    }

    const onCancelClick = () => {
        setEditMode(false);
        setEditTitle(bookmark.title);
    }

    const onTitleChange = e => {
        setEditTitle(e.target.value);
    }

    const onUpdateClick = async () => {
        await axios.post('/api/bookmark/updatetitle', { title: editTitle, bookmarkId: bookmark.Id });
        await reload();
        setEditMode(false);
    }

    const onDeleteClick = async () => {
        await axios.post('/api/bookmark/delete', { bookmarkId: bookmark.Id });
        await reload();
        setEditMode(false);
    }


    return (<>
        <tr>
            <td>
                {!editMode && bookmark.title}
                {editMode && <input type='text'
                    className='form-control'
                    onChange={onTitleChange}
                    value={editTitle}
                    placeholder="Title" />}
            </td>
            <td>
                <a href={bookmark.url} target="_blank">
                    {bookmark.url}
                </a>
            </td>
            <td>
            {!editMode && <button className='btn btn-outline-info' onClick={onEditClick}>Edit Title</button>}
            {editMode &&
                <>
                < button className='btn btn-outline-warning' onClick={onUpdateClick}>Update</button>
                <button className='btn btn-dark' onClick={onCancelClick}>Cancel</button>
                </>
            }
            <button className='btn btn-danger' onClick={onDeleteClick}>Delete</button>
            </td>
        </tr >
    </>)

}

export default BookmarkRow;
