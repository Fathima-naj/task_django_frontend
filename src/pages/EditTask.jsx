import { useEffect, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../services/api";
import { toLocalDateInputValue } from "../utils/date";


function EditTask() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [form, setForm] = useState({

        title: "",
        description: "",
        status: "Pending",
        priority: "Medium",
        due_date: ""

    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [originalDueDate, setOriginalDueDate] = useState("");
    const [todayString] = useState(() => toLocalDateInputValue());


    useEffect(() => {

        const fetchTask = async () => {

            try {

                const response = await api.get(`tasks/${id}/`);

                setForm(response.data);
                setOriginalDueDate(response.data.due_date);

            } catch (err) {

                setError("Unable to load this task. It may have been removed.");

            } finally {
                setLoading(false);
            }

        };

        fetchTask();

    }, [id, navigate]);


    const handleChange = (e) => {
        if (
            e.target.name === "due_date" &&
            e.target.value < todayString &&
            e.target.value !== originalDueDate
        ) {
            setError("Choose today or a future due date.");
            return;
        }

        setError("");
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

            await api.put(`tasks/${id}/`, form);
            navigate("/dashboard");

        } catch (err) {

            setError("Unable to update task. Check the details and try again.");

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
                <p className="eyebrow">Task details</p>
                <h1>Edit task</h1>
                <p className="form-intro">Update the task details and save your changes.</p>

                {error && <p className="message message-error" role="alert">{error}</p>}
                {loading ? (
                    <div className="loading-state" role="status">Loading task…</div>
                ) : error ? (
                    <div className="form-actions">
                        <Link className="button button-secondary" to="/dashboard">Back to tasks</Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="form-fields">
                            <div className="field">
                                <label htmlFor="title">Task title</label>
                                <input id="title" name="title" value={form.title} onChange={handleChange} required />
                            </div>
                            <div className="field">
                                <label htmlFor="description">Description</label>
                                <textarea id="description" name="description" value={form.description} onChange={handleChange} required />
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
                                    min={
                                        originalDueDate < todayString
                                            ? originalDueDate
                                            : todayString
                                    }
                                    value={form.due_date}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-actions">
                            <Link className="button button-secondary" to="/dashboard">Cancel</Link>
                            <button className="button" type="submit" disabled={isSubmitting}>
                                {isSubmitting ? "Saving…" : "Save changes"}
                            </button>
                        </div>
                    </form>
                )}
            </section>
        </main>

    );

}

export default EditTask;