// import { createContext, useEffect, useState } from "react";
// import { jwtDecode } from 'jwt-decode';
// // Create the UserContext
// export const UserContext = createContext();

// // Create the UserContextProvider component
// export const UserContextProvider = ({ children }) => {
//     const [token, setToken] = useState(localStorage.getItem('token')); 
//     const decodedToken = token ? jwtDecode(token) : "";
//     console.log('decodedToken', decodedToken);

//     const isLoggedIn = () => {
//         if (token) {
//             try {
//                 const currentTime = Date.now() / 1000; // Convert to seconds
//                 if (decodedToken.exp < currentTime) {
//                     console.log('Token expired');
//                     return false;
//                 }
//                 return true;
//             } catch (error) {
//                 console.log(error);
//                 return false;
//             }
//         } else {
//             console.log('Login first');
//             return false;
//         }
//     };

//     // Effect to synchronize local storage with token state
//     useEffect(() => {
//         if (token) {
//             localStorage.setItem('token', token);
//         } else {
//             localStorage.removeItem('token'); // Remove token if null
//         }
//     }, [token]);

    

//   return (
//     <UserContext.Provider value={{ setToken, isLoggedIn, token, decodedToken }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

import { createContext, useEffect, useState, useCallback } from "react";
import { jwtDecode } from 'jwt-decode';

export const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [decodedToken, setDecodedToken] = useState(null);

    // Memoized function to update both token and decodedToken
    const updateToken = useCallback((newToken) => {
        setToken(newToken);
        if (newToken) {
            try {
                const decoded = jwtDecode(newToken);
                setDecodedToken(decoded);
                localStorage.setItem('token', newToken);
            } catch (error) {
                console.error('Invalid token:', error);
                setDecodedToken(null);
                localStorage.removeItem('token');
            }
        } else {
            setDecodedToken(null);
            localStorage.removeItem('token');
        }
    }, []);

    const logout = useCallback(() => {
        updateToken(null);
    }, [updateToken]);

    // Initialize on mount
    useEffect(() => {
        updateToken(token);
    }, [updateToken]);

    const isLoggedIn = useCallback(() => {
        if (!token || !decodedToken) return false;
        try {
            const currentTime = Date.now() / 1000;
            return decodedToken.exp > currentTime;
        } catch (error) {
            console.error('Token validation error:', error);
            return false;
        }
    }, [token, decodedToken]);

    return (
        <UserContext.Provider value={{ 
            token, 
            decodedToken, 
            isLoggedIn, 
            setToken: updateToken, // Use the memoized update function
            logout 
        }}>
            {children}
        </UserContext.Provider>
    );
};