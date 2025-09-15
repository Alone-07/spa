import React, { createContext, useContext, useState, useEffect } from "react";

type User = {
  id: number;
  name: string;
  role: "user" | "shop_owner" | "admin";
  email: string;
};

type AuthContextType = {
  user: User | null;
  authLogin : (logged: boolean) => void;
  authLogout : () => void;
  isLogged: boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    // load user if already logged in
    const token = localStorage.getItem("authToken");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const authLogin = (logged: boolean) => {
    // localStorage.setItem("authToken", token);
    // localStorage.setItem("user", JSON.stringify(userData));
    setIsLogged(logged);
  };

  const authLogout = () => {
    localStorage.removeItem("authToken");
    // localStorage.removeItem("user");
    setIsLogged(false);
  };

  return (
    <AuthContext.Provider value={{ user, authLogin, authLogout, isLogged}}>
      {children}
    </AuthContext.Provider>
  );
};

// custom hook for easier access
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
