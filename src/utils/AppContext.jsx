import { createContext, useState } from 'react';
import { mockStudents, mockPerformances, mockUsers } from './mockData.js';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [students, setStudents] = useState(mockStudents);
  const [performances, setPerformances] = useState(mockPerformances);
  const [users] = useState(mockUsers);
  const [currentUser, setCurrentUser] = useState({ role: '', loggedIn: false, userId: null });

  return (
    <AppContext.Provider value={{ students, setStudents, performances, setPerformances, users, currentUser, setCurrentUser }}>
      {children}
    </AppContext.Provider>
  );
};