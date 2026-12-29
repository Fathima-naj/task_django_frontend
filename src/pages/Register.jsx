import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";


function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);


    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setIsSubmitting(true);

        try {

            await api.get("csrf/");

            const response = await api.post(
                "register/",
                form
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/login");
            }, 1000);

        } catch (err) {

            const responseError = err.response?.data;
            setError(
                responseError
                    ? Object.values(responseError).flat().join(" ")
                    : "Registration failed. Please try again."
            );

        } finally {
            setIsSubmitting(false);
        }

    };


    return (

        <main className="auth-page">
            <section className="form-card auth-card">
                <Link className="brand" to="/register">
                    <span className="brand-mark" aria-hidden="true">✓</span>
                    Taskflow
                </Link>
                <p className="eyebrow">Get organized</p>
                <h1>Create your account</h1>
                <p className="form-intro">A clear place to plan your work and keep track of what matters.</p>

                {message && <p className="message message-success" role="status">{message}</p>}
                {error && <p className="message message-error" role="alert">{error}</p>}

                <form className="form-fields" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            type="text"
                            name="username"
                            autoComplete="username"
                            value={form.username}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            autoComplete="new-password"
                            minLength={8}
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button className="button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating account…" : "Create account"}
                    </button>
                </form>

                <p className="form-footer">
                    Already registered?
                    <Link to="/login">Sign in</Link>
                </p>
            </section>
        </main>

    );

}

export default Register;