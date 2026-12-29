import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [username, setUsername] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setIsSubmitting(true);

        try {

            await login(username, password);

            navigate("/dashboard");

        } catch (err) {

            setError(err.response?.data?.detail || "Invalid username or password");

        } finally {
            setIsSubmitting(false);
        }

    };


    return (

        <main className="auth-page">
            <section className="form-card auth-card">
                <Link className="brand" to="/login">
                    <span className="brand-mark" aria-hidden="true">✓</span>
                    Taskflow
                </Link>
                <p className="eyebrow">Welcome back</p>
                <h1>Sign in to your workspace</h1>
                <p className="form-intro">Pick up where you left off and keep your tasks on track.</p>

                {error && <p className="message message-error" role="alert">{error}</p>}

                <form className="form-fields" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button className="button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Signing in…" : "Sign in"}
                    </button>
                </form>

                <p className="form-footer">
                    New to Taskflow?
                    <Link to="/register">Create an account</Link>
                </p>
            </section>
        </main>

    );

}

export default Login;