import { createContext, useContext, useState, useEffect } from 'react';

// initialize context
const UserContext = createContext();

// custom hook to access context easily
// only to used under userprovider
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);

  // load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('insurance_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData) => {
    let user;
    
    if (typeof userData === 'string') {
      // handle role
      user = { role: userData, name: 'User' };
    } else {
      // handle user object
      user = {
        id: userData.id || 1,
        name: userData.name || userData.email || 'User',
        email: userData.email,
        role: userData.role,
        phone: userData.phone,
        address: userData.address,
        dateOfBirth: userData.dateOfBirth,
        joinDate: userData.joinDate,
        customerId: userData.customerId,
        agentId: userData.agentId
      };
    }
    
    setCurrentUser(user);
    // save to localstorage
    localStorage.setItem('insurance_user', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    // clear from localstorage
    localStorage.removeItem('insurance_user');
  };

  return (
    <UserContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}; 