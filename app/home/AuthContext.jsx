"use client";
import {createContext, useContext, useEffect, useState} from "react";
import Validation from "@/app/home/validation";

const AuthContext = createContext();
export function AuthProvider({ children }) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Validation({ setIsLoggedIn }, { setLoading });
    }, [setIsLoggedIn]);
    return (
        <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, loading}}>
            {children}
        </AuthContext.Provider>
    );
}
export function useAuth() {
    return useContext(AuthContext);
}