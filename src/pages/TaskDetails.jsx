import { useEffect, useState } from "react";

import { useParams, Link } from "react-router-dom";

import api from "../services/api";


function TaskDetails() {

    const { id } = useParams();

    const [task, setTask] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);


    useEffect(() => {

        const fetchTask = async () => {

            try {

                const response = await api.get(`tasks/${id}/`);

                setTask(response.data);

            } catch (err) {

                setError("Unable to retrieve this task. It may have been removed.");

            } finally {
                setLoading(false);
            }

        };

        fetchTask();

    }, [id]);


    if (loading) return <div className="loading-indicator" role="status">Loading task…</div>;

    if (error || !task) {
        return (
            <main className="form-page">
                <section className="form-card">
                    <p className="message message-error" role="alert">{error || "Task not found."}</p>
                    <Link className="button button-secondary" to="/dashboard">Back to tasks</Link>
                </section>
            </main>
        );
    }

    return (
        <div className="app-shell">
            <header className="topbar">
                <Link className="brand" to="/dashboard">
                    <span className="brand-mark" aria-hidden="true">✓</span>
                    Taskflow
                </Link>
                <Link className="button button-secondary button-small" to="/dashboard">Back to tasks</Link>
            </header>
            <main className="page-content">
                <section className="detail-card">
                    <p className="eyebrow">Task details</p>
                    <h1>{task.title}</h1>
                    <p className="detail-description">{task.description}</p>
                    <div className="detail-grid">
                        <div className="detail-item">
                            <span>Status</span>
                            <strong>{task.status}</strong>
                        </div>
                        <div className="detail-item">
                            <span>Priority</span>
                            <strong>{task.priority}</strong>
                        </div>
                        <div className="detail-item">
                            <span>Due date</span>
                            <strong>{task.due_date}</strong>
                        </div>
                        <div className="detail-item">
                            <span>Created</span>
                            <strong>{new Date(task.created_at).toLocaleString()}</strong>
                        </div>
                    </div>
                    <div className="detail-actions">
                        <Link className="button" to={`/edit-task/${task.id}`}>Edit task</Link>
                        <Link className="button button-secondary" to="/dashboard">Back to tasks</Link>
                    </div>
                </section>
            </main>
        </div>
    );

}

export default TaskDetails;