import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import UserProvider from './UserContext';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import MyBookmarks from './Pages/MyBookmarks';
import AddBookmark from './Pages/addBookmarkjsx';
import Logout from './Pages/Logout';
import PrivateRoute from './PrivateRoute';
const App = () => {
    return (
        <UserProvider>
            <Layout>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/login' element={<Login />} />
                    <Route path='/signup' element={<Signup />} />
                    <Route path='/mybookmarks' element={
                        <PrivateRoute>
                            <MyBookmarks />
                        </PrivateRoute>} />
                    <Route path='/addbookmark' element={
                        <PrivateRoute>
                            <AddBookmark />
                        </PrivateRoute>} />
                    <Route path='/logout' element={<Logout />} />

                </Routes>
            </Layout>
        </UserProvider>
    );
}

export default App;