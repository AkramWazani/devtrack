import { useState } from "react";
import {
    User,
    Mail,
    Lock,
    Eye,
    EyeOff,
    CheckCircle2,
    Layers,
    Users,
    LayoutDashboard
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import axios from "axios";
import { registerUser } from "../services/auth.service";

export default function Register() {

    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const strength = [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password)
    ].filter(Boolean).length;

    const strengthLabels = [
        "",
        "Weak",
        "Fair",
        "Good",
        "Strong"
    ];


    const handleRegister = async (
    e: FormEvent<HTMLFormElement>
) => {
    e.preventDefault();

    if (loading) return;

    setError("");

    if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
    }

    if (new TextEncoder().encode(password).length > 72) {
        setError("Password is too long.");
        return;
    }

    try {
        setLoading(true);

        await registerUser({
            name: name.trim(),
            email: email.trim(),
            password
        });

        navigate("/login", { replace: true });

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
        <main className="register-page">

            {/* Left Section */}

            <aside className="register-showcase">

                <div className="showcase-brand">
                    <Layers size={30} />
                    Dev<span>Track</span>
                </div>

                <div className="showcase-content">

                    <div className="showcase-badge">
                        YOUR PRODUCTIVITY WORKSPACE
                    </div>

                    <h1>
                        Build better.
                        <br />
                        <span>Together.</span>
                    </h1>

                    <p>
                        Organize your projects, manage your
                        tasks, and collaborate with your team.
                        All in one workspace.
                    </p>

                    <div className="mini-board">

                        {[
                            {
                                title: "To do",
                                tasks: ["Design system", "New features"]
                            },
                            {
                                title: "In progress",
                                tasks: ["Build dashboard", "API integration"]
                            },
                            {
                                title: "Done",
                                tasks: ["Project setup", "Authentication"]
                            }
                        ].map((column, index) => (

                            <div
                                className="mini-column"
                                key={column.title}
                            >

                                <div className="mini-column-title">
                                    <span className={`status-dot status-${index}`} />
                                    {column.title}
                                </div>

                                {column.tasks.map(task => (

                                    <div
                                        className="mini-task"
                                        key={task}
                                    >
                                        {task}

                                        <div className="mini-task-bottom">
                                            <span className="task-tag">
                                                Project
                                            </span>

                                            {index === 2 && (
                                                <CheckCircle2 size={14} />
                                            )}
                                        </div>

                                    </div>

                                ))}

                            </div>

                        ))}

                    </div>

                    <div className="showcase-features">

                        <div>
                            <LayoutDashboard size={18} />
                            Manage projects
                        </div>

                        <div>
                            <Users size={18} />
                            Collaborate
                        </div>

                        <div>
                            <CheckCircle2 size={18} />
                            Track progress
                        </div>

                    </div>

                </div>

                <div className="showcase-footer">
                    Turn ideas into progress.
                </div>

            </aside>

            {/* Right Section */}

            <section className="register-form-section">

                <div className="register-form-container">

                    <div className="register-heading">

                        <span className="register-welcome">
                            GET STARTED
                        </span>

                        <h2>Create your account</h2>

                        <p>
                            Start your journey with DevTrack.
                        </p>

                    </div>

                    <form onSubmit={handleRegister}>

                        <label htmlFor="name">
                            Full name
                        </label>

                        <div className="input-group">
                            <User size={18} />

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your name"
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            minLength={2}
                            maxLength={100}
                            required
                        />
                        </div>

                        <label htmlFor="email">
                            Email address
                        </label>

                        <div className="input-group">
                            <Mail size={18} />

                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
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
                                placeholder="At least 8 characters"
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                aria-label={showPassword
                                    ? "Hide password"
                                    : "Show password"}
                                onClick={() => setShowPassword(prev => !prev)}
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />}
                            </button>

                        </div>

                        {password && (

                            <div className="password-strength">

                                <div className="strength-bars">

                                    {[1, 2, 3, 4].map(level => (

                                        <span
                                            key={level}
                                            className={
                                                level <= strength
                                                    ? `active strength-${strength}`
                                                    : ""
                                            }
                                        />

                                    ))}

                                </div>

                                <p aria-live="polite">
                                    {strengthLabels[strength] || "Very weak"}
                                </p>

                            </div>

                        )}

                        <label htmlFor="confirmPassword">
                            Confirm password
                        </label>

                        <div className="input-group">

                            <Lock size={18} />

                            <input
                                id="confirmPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="Repeat your password"
                                autoComplete="new-password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                required
                            />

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
                        {loading ? "Creating account..." : "Create account"}
                        </button>

                    </form>

                    <p className="auth-footer">
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>

                </div>

            </section>

        </main>
    );
}