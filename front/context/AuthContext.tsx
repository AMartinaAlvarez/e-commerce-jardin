"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface authContextProps {
  dataUser: userSesionInterface | null;
  setDataUser: (dataUser: userSesionInterface | null) => void;
  logout: () => void;
}

const authContext = createContext<authContextProps>({
  dataUser: null,
  setDataUser: () => {},
  logout: () => {},
});

interface AuthProviderProps {
  children: React.ReactElement;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [dataUser, setDataUser] = useState<userSesionInterface | null>(null);

  useEffect(() => {
    if (dataUser) {
      localStorage.setItem("userSesion", JSON.stringify(dataUser));
    }
  }, [dataUser]);

  useEffect(() => {
    if (typeof window !== "undefined" && window.localStorage) {
      const dataFromLocalStorage = localStorage.getItem("userSesion");
      if (dataFromLocalStorage) {
        setDataUser(JSON.parse(dataFromLocalStorage));
      }
    }
  }, []);

  const logout = () => {
    setDataUser(null);
    localStorage.removeItem("userSesion");
  };

  return (
    <authContext.Provider value={{ setDataUser, logout, dataUser }}>
      {children}
    </authContext.Provider>
  );
};

export const useAuth = () => useContext(authContext);
