import { createContext, useEffect, useState } from 'react';
import { account } from '../lib/appwrite'; 
import { ID } from '../lib/appwrite'; // Import ID from appwrite.js


export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  async function login(email, password) {
    try {
      await account.createEmailPasswordSession(email, password);
      const userData = await account.get();
      setUser(userData);
    } catch (error) {
      throw Error(error.message);
    }
  }

  async function register(email, password, name) {
    try {
        const userId = ID.unique(); // Generate a unique user ID
      await account.create(
        userId, // Use the unique user ID
        email,
        password,
        name
      );
      await login(email, password);
    } catch (error) {
      throw Error(error.message);
    }
  }

  async function logout() {
    await account.deleteSession('current');
    setUser(null);
  }

  async function getInitialUserValue() {
    try {
      const response = await account.get();
      setUser(response);
    } catch (error) {
      setUser(null);
    } finally {
      setAuthChecked(true);
    }
  }

  useEffect(() => {
    getInitialUserValue();
  }, []);

  return (
    <UserContext.Provider value={{ user, login, register, logout, authChecked }}>
      {children}
    </UserContext.Provider>
  );
}
