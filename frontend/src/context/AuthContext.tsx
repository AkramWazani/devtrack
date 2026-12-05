import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import type { ReactNode } from "react";
import type { User, LoginData } from "../types/auth.types";

import {
    loginUser,
    getCurrentUser
} from "../services/auth.service";

interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (data: LoginData) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

export function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(null);

    const [token, setToken] = useState<string | null>(
        () => localStorage.getItem("devtrack-token")
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }

        let active = true;

        const loadUser = async () => {
            try {
                const data = await getCurrentUser(token);

                if (active) {
                    setUser(data.user);
                }

            } catch {
                if (active) {
                    localStorage.removeItem("devtrack-token");
                    setToken(null);
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadUser();

        return () => {
            active = false;
        };

    }, [token]);

    const login = async (data: LoginData) => {

        const response = await loginUser(data);

        if (!response.success || !response.token) {
            throw new Error("Login failed.");
        }

        localStorage.setItem(
            "devtrack-token",
            response.token
        );

        setToken(response.token);
        setUser(response.user);
    };

    const logout = () => {

        localStorage.removeItem("devtrack-token");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!user && !!token,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
}