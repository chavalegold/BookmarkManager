import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useUser } from '../UserContext';
import Loader from '../components/Loader';
import BookmarkRow from '../components/BookmarkRow';

const MyBookmarks = () => {

    const [bookmarkTable, setBookmarkTable] = useState([]);

    useEffect(() => {

        loadTable();
    }, [])

    const loadTable = async () => {
        const { data } = await axios.get('/api/bookmark/getbookmarks');
        setBookmarkTable(data)
    }

    


    const { firstName, lastName } = useUser().user;

    return (<>
        <div className='row' ><div className='col-md-12'>

        <h1 style={{marginTop: '120 px'} }>Welcome Back {firstName} {lastName} </h1>
        <br />
        <Link to='/addbookmark' className='btn btn-success'>Add Bookmark</Link>
        <br />
        <table className="table table-hover table-striped table-bordered">
            <thead>
                <tr>
                    <th>Title</th>
                    <th>Url</th>
                    <th>Edit/Delete</th>
                </tr>
            </thead>
            <tbody>
                {bookmarkTable.map(b => <BookmarkRow
                    key={b.Id}
                    bookmark={b}
                    reload={loadTable}
                />)}
            </tbody>
            </table>
        </div>
        </div>
    </>)
}

export default MyBookmarks;