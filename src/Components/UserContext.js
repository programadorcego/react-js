import { createContext } from "react";
import { useContext } from "react";

export const UserContext = createContext({});

export const useAuth = () => {
    const context = useContext(UserContext);
    return context;
};