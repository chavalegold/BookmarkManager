import React, { useEffect } from 'react';
import axios from 'axios';
import { useUser } from '../UserContext';
import { useNavigate } from 'react-router-dom';

const Logout = () => {

    const { setUser } = useUser();
    const { navigate } = useNavigate();

    useEffect(() => {
        const logoutUser = async () => {
            await axios.get('/api/account/logout');
            setUser(null);
            navigate('/login');
        }
        logoutUser();
    }, []);

    return (<></>)

}

export default Logout;