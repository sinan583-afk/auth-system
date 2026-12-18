
import {createContext,useContext,useState,useEffect} from "react";

import {
  registerUser,
  getUserByEmail,
  getUserById,
  checkUsername as checkUsernameAPI,} from "../services/authApi";


export const AuthContext = createContext();


export function AuthProvider({ children }) {

  
  const [user, setUser] = useState(null);


  const [isLoading, setIsLoading] = useState(true);


  const fetchCurrentUser = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        setUser(null);
        return;
      }

      const response = await getUserById(userId);

      setUser(response.data);

    } catch (error) {
      console.log(error);
      localStorage.removeItem("userId");
      setUser(null);

    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    fetchCurrentUser();
  }, []);

  
  const checkUsername = async (username) => {
    const response = await checkUsernameAPI(username);

    return response.data.length > 0;
  };

  
  const register = async (userData) => {
    const exists = await checkUsername(userData.username);

    if (exists) {
      throw new Error("Username already exists");
    }

    const response = await registerUser(userData);

    return response.data;
  };

  
  const login = async (credentials) => {
    const response = await getUserByEmail(credentials.email);

    const foundUser = response.data[0];

    if (!foundUser) {
      throw new Error("User not found");
    }

    if (foundUser.password !== credentials.password) {
      throw new Error("Invalid password");
    }

    localStorage.setItem("userId", foundUser.id);

    setUser(foundUser);

    return foundUser;
  };

  
  const logout = () => {
    localStorage.removeItem("userId");

    setUser(null);
  };

  
  const isAuthenticated = () => {
    return user !== null;
  };

  
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        fetchCurrentUser,
        checkUsername,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
