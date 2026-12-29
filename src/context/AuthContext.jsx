import { createContext, useContext, useEffect, useState } from "react";

import api from "../services/api";

const AuthContext = createContext();


export function AuthProvider({ children }) {

    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const restoreSession = async () => {
            try {
                await api.get("csrf/");
                await api.post("token/refresh/");
                if (mounted) {
                    setIsAuthenticated(true);
                }
            } catch {
                if (mounted) {
                    setIsAuthenticated(false);
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        };

        restoreSession();
        return () => {
            mounted = false;
        };
    }, []);

    const login = async (username, password) => {
        await api.get("csrf/");

        await api.post("login/", {
            username,
            password
        });

        setIsAuthenticated(true);

    };


    const logout = async () => {
        try {
            await api.post("logout/");
        } finally {
            setIsAuthenticated(false);
        }

    };


    return (

        <AuthContext.Provider
            value={{
                isAuthenticated,
                isLoading,
                login,
                logout
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}


export function useAuth() {

    return useContext(AuthContext);

}