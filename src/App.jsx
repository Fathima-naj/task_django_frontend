import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import TaskDetails from "./pages/TaskDetails";


function HomeRedirect() {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        return <div className="loading-indicator" role="status">Restoring your session…</div>;
    }

    return <Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />;
}


function App() {

    return (

        <AuthProvider>

            <BrowserRouter>

                <Routes>

                    <Route path="/" element={<HomeRedirect />} />

                    {/* Public Routes */}

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />


                    {/* Protected Routes */}

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/add-task"
                        element={
                            <ProtectedRoute>
                                <AddTask />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/edit-task/:id"
                        element={
                            <ProtectedRoute>
                                <EditTask />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/task/:id"
                        element={
                            <ProtectedRoute>
                                <TaskDetails />
                            </ProtectedRoute>
                        }
                    />


                    <Route
                        path="*"
                        element={<HomeRedirect />}
                    />

                </Routes>

            </BrowserRouter>

        </AuthProvider>

    );

}

export default App;