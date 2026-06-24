import { useState, useEffect, useContext, createContext } from 'react';
import axios from 'axios';
import Loader from './components/Loader';

const UserContext = createContext();

const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isLoadingUser, setIsLoadingUser] = useState(true);

    useEffect(() => {
        
        loadUser();
    }, []);

    const loadUser = async () => {
        const { data } = await axios.get('/api/account/getcurrentuser');
        setUser(data);
        setIsLoadingUser(false);
    }

    if (isLoadingUser) {
        return <Loader />
    }

    const value = {
        user,
        setUser
    }

    return (
        <UserContext.Provider value={value}>
            {children }
        </UserContext.Provider>
    )

}

const useUser = () => useContext(UserContext);

export { useUser };
export default UserProvider;






