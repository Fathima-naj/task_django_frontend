import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import api from "../services/api";

import { useAuth } from "../context/AuthContext";
import { toLocalDateInputValue } from "../utils/date";


function Dashboard() {

    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("due-date");
    const [today] = useState(() => new Date());
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const { logout } = useAuth();

    const fetchTasks = async () => {
        setError("");
        try {
            const response = await api.get("tasks/");
            setTasks(response.data);
        } catch (err) {
            setError("Unable to load tasks");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const deleteTask = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        setDeletingTaskId(id);
        try {
            await api.delete(`tasks/${id}/`);
            setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
        } catch (err) {
            setError("Unable to delete task");
        } finally {
            setDeletingTaskId(null);
        }
    };

    const handleLogout = async () => {
        await logout();
    };

    const completedTasks = tasks.filter((task) => task.status === "Completed").length;
    const activeTasks = tasks.length - completedTasks;
    const todayString = toLocalDateInputValue(today);
    const overdueTasks = tasks.filter(
        (task) => task.status !== "Completed" && task.due_date < todayString
    ).length;
    const normalizedSearch = search.trim().toLowerCase();
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    const visibleTasks = tasks
        .filter((task) => {
            const matchesStatus = statusFilter === "All"
                || (statusFilter === "Open" && task.status !== "Completed")
                || task.status === statusFilter;
            const matchesSearch = !normalizedSearch
                || `${task.title} ${task.description}`.toLowerCase().includes(normalizedSearch);
            return matchesStatus && matchesSearch;
        })
        .sort((first, second) => {
            if (sortBy === "priority") {
                return priorityOrder[second.priority] - priorityOrder[first.priority]
                    || first.due_date.localeCompare(second.due_date);
            }
            if (sortBy === "newest") {
                return new Date(second.created_at) - new Date(first.created_at);
            }
            return first.due_date.localeCompare(second.due_date);
        });

    return (
        <div className="app-shell">
            <header className="topbar">
                <Link className="brand" to="/dashboard">
                    <span className="brand-mark" aria-hidden="true">✓</span>
                    Taskflow
                </Link>
                <div className="topbar-actions">
                    <span className="user-label">Your personal workspace</span>
                    <button className="button button-secondary button-small" onClick={handleLogout}>
                        Log out
                    </button>
                </div>
            </header>

            <main className="page-content">
                <div className="page-heading dashboard-heading">
                    <div>
                        <p className="eyebrow">Your workspace</p>
                        <h1>Good to see you</h1>
                        <p>Keep your priorities clear and your work moving.</p>
                    </div>
                    <div className="dashboard-heading-actions">
                        <span className="today-label">
                            {today.toLocaleDateString(undefined, {
                                weekday: "long",
                                month: "long",
                                day: "numeric"
                            })}
                        </span>
                        <Link className="button" to="/add-task"><span aria-hidden="true">＋</span> New task</Link>
                    </div>
                </div>

                <section className="stats-grid" aria-label="Task summary">
                    <article className="stat-card">
                        <p className="stat-label">Total tasks</p>
                        <p className="stat-value">{tasks.length}</p>
                    </article>
                    <article className="stat-card">
                        <p className="stat-label">Still to do</p>
                        <p className="stat-value">{activeTasks}</p>
                    </article>
                    <article className="stat-card">
                        <p className="stat-label">Completed</p>
                        <p className="stat-value">{completedTasks}</p>
                    </article>
                    <article className="stat-card stat-card-alert">
                        <p className="stat-label">Overdue</p>
                        <p className="stat-value">{overdueTasks}</p>
                    </article>
                </section>

                {error && <p className="message message-error" role="alert">{error}</p>}

                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <h2>Your tasks</h2>
                            <span>{visibleTasks.length} of {tasks.length} {tasks.length === 1 ? "task" : "tasks"}</span>
                        </div>
                    </div>

                    <div className="task-toolbar">
                        <label className="task-search">
                            <span className="visually-hidden">Search tasks</span>
                            <span className="search-icon" aria-hidden="true">⌕</span>
                            <input
                                type="search"
                                placeholder="Search tasks..."
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                            />
                        </label>
                        <div className="task-filters" role="group" aria-label="Filter tasks by status">
                            {["All", "Open", "Completed"].map((filter) => (
                                <button
                                    key={filter}
                                    className={`filter-button${statusFilter === filter ? " is-active" : ""}`}
                                    type="button"
                                    aria-pressed={statusFilter === filter}
                                    onClick={() => setStatusFilter(filter)}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                        <label className="task-sort">
                            <span>Sort by</span>
                            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                                <option value="due-date">Due date</option>
                                <option value="priority">Priority</option>
                                <option value="newest">Recently added</option>
                            </select>
                        </label>
                    </div>

                    {loading ? (
                        <div className="loading-state" role="status">Loading your tasks…</div>
                    ) : tasks.length === 0 ? (
                        <div className="empty-state">
                            <strong>Nothing on your list yet</strong>
                            <span>Create a task to start organizing your work.</span>
                            <Link className="button" to="/add-task">Create your first task</Link>
                        </div>
                    ) : visibleTasks.length === 0 ? (
                        <div className="empty-state">
                            <strong>No matching tasks</strong>
                            <span>Try a different search or status filter.</span>
                        </div>
                    ) : (
                        <div className="table-wrap">
                            <table className="task-table">
                                <thead>
                                    <tr>
                                        <th>Task</th>
                                        <th>Status</th>
                                        <th>Priority</th>
                                        <th>Due date</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {visibleTasks.map((task) => {
                                        const isOverdue = task.status !== "Completed" && task.due_date < todayString;
                                        const isDueToday = task.status !== "Completed" && task.due_date === todayString;
                                        const formattedDueDate = new Date(`${task.due_date}T00:00:00`)
                                            .toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

                                        return (
                                        <tr key={task.id}>
                                            <td><Link className="task-title" to={`/task/${task.id}`}>{task.title}</Link></td>
                                            <td>
                                                <span className={`status-pill status-${task.status.toLowerCase().replace(/\s+/g, "-")}`}>
                                                    {task.status}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={`priority-pill priority-${task.priority.toLowerCase()}`}>
                                                    {task.priority}
                                                </span>
                                            </td>
                                            <td>
                                                <span className={isOverdue ? "due-date is-overdue" : isDueToday ? "due-date is-today" : "due-date"}>
                                                    {isOverdue ? "Overdue · " : isDueToday ? "Today · " : ""}
                                                    {formattedDueDate}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="task-actions">
                                                    <Link to={`/edit-task/${task.id}`}>Edit</Link>
                                                    <button
                                                        className="text-button"
                                                        disabled={deletingTaskId === task.id}
                                                        onClick={() => deleteTask(task.id)}
                                                    >
                                                        {deletingTaskId === task.id ? "Deleting…" : "Delete"}
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default Dashboard;