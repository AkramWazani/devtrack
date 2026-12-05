import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Lamp from "../components/Lamp";
import "../styles/auth.css";
import { Link, useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const [isOn, setIsOn] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (
    e: FormEvent<HTMLFormElement>
) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    try {
        setLoading(true);

        await login({
    email: email.trim(),
    password
});

navigate("/dashboard", { replace: true });
    } catch (err) {
        if (axios.isAxiosError(err)) {
            setError(
                err.response?.data?.message ||
                "Unable to connect to the server."
            );
        } else {
            setError("Something went wrong.");
        }
    } finally {
        setLoading(false);
    }
};

    return (
        <main className="auth-page">

            <Lamp
                isOn={isOn}
                onToggle={() => setIsOn(prev => !prev)}
            />

            <p className="lamp-hint">
                {isOn
                    ? "Pull again to turn off"
                    : "Pull the cord to get started"}
            </p>

            <section
                className={`auth-card ${isOn ? "visible" : ""}`}
                inert={!isOn}
            >

                <div className="auth-brand">
                    Dev<span>Track</span>
                </div>

                <h1>Welcome back</h1>

                <p className="auth-subtitle">
                    Sign in to manage your projects.
                </p>

                <form onSubmit={handleLogin}>

                    <label htmlFor="email">
                        Email address
                    </label>

                    <div className="input-group">
                        <Mail size={18} />

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            required
                        />
                    </div>

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="input-group">
                        <Lock size={18} />

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            aria-label={showPassword
                                ? "Hide password"
                                : "Show password"}
                            onClick={() =>
                                setShowPassword(prev => !prev)
                            }
                        >
                            {showPassword
                                ? <EyeOff size={18} />
                                : <Eye size={18} />}
                        </button>
                    </div>

                    {error && (
    <p className="register-error" role="alert">
        {error}
    </p>
)}



<button
    type="submit"
    className="auth-button"
    disabled={loading}
>
    {loading ? "Signing in..." : "Sign in"}
</button>
                </form>

                <p className="auth-footer">
                    Don't have an account?{" "}
                    <Link to="/register">Create account</Link>
                </p>

            </section>

        </main>
    );
}