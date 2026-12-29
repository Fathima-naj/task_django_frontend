import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import api from "../services/api";
import { toLocalDateInputValue } from "../utils/date";


function AddTask() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        due_date: ""

    });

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
        setError("");
        setIsSubmitting(true);

        try {

            await api.post("tasks/", form);
            navigate("/dashboard");

        } catch (err) {

            setError("Unable to create task. Check the details and try again.");

        } finally {
            setIsSubmitting(false);
        }

    };


    return (

        <main className="form-page">
            <section className="form-card">
                <Link className="brand" to="/dashboard">
                    <span className="brand-mark" aria-hidden="true">✓</span>
                    Taskflow
                </Link>
                <p className="eyebrow">New item</p>
                <h1>Create a task</h1>
                <p className="form-intro">Add the details now. You can always update them later.</p>

                {error && <p className="message message-error" role="alert">{error}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="form-fields">
                        <div className="field">
                            <label htmlFor="title">Task title</label>
                            <input
                                id="title"
                                name="title"
                                placeholder="e.g. Prepare project update"
                                value={form.title}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                placeholder="Add useful context or next steps"
                                value={form.description}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="status">Status</label>
                            <select id="status" name="status" value={form.status} onChange={handleChange}>
                                <option>Pending</option>
                                <option>In Progress</option>
                                <option>Completed</option>
                            </select>
                        </div>
                        <div className="field">
                            <label htmlFor="priority">Priority</label>
                            <select id="priority" name="priority" value={form.priority} onChange={handleChange}>
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>
                        <div className="field">
                            <label htmlFor="due_date">Due date</label>
                            <input
                                id="due_date"
                                type="date"
                                name="due_date"
                                min={toLocalDateInputValue()}
                                value={form.due_date}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>
                    <div className="form-actions">
                        <Link className="button button-secondary" to="/dashboard">Cancel</Link>
                        <button className="button" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Creating…" : "Create task"}
                        </button>
                    </div>
                </form>
            </section>
        </main>

    );

}

export default AddTask;