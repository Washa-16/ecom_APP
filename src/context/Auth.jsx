import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [authtoken, setAuthtoken] = useState(localStorage.getItem("authtoken"));
  //   useEffect(() => {
  //     const token = localStorage.getItem("authtoken");
  //     if (token) {
  //       setAuthtoken(token);
  //     }
  //   },[]);

  const login = (authtoken) => {
    localStorage.setItem("authtoken", authtoken);
    console.log(authtoken, "Login token");
    setAuthtoken(authtoken);
  };

  const logout = () => {
    localStorage.removeItem("authtoken");
    setAuthtoken(null)
    console.log(authtoken, "Logout token");

    setAuthtoken(null);
  };

  return (
    <AuthContext.Provider value={{ authtoken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
