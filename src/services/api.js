import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
});


api.interceptors.request.use((config) => {
    const method = config.method?.toLowerCase();
    if (method && !["get", "head", "options", "trace"].includes(method)) {
        const csrfCookie = document.cookie
            .split("; ")
            .find((cookie) => cookie.startsWith("csrftoken="));
        if (csrfCookie) {
            config.headers["X-CSRFToken"] = decodeURIComponent(
                csrfCookie.split("=")[1]
            );
        }
    }
    return config;

});


api.interceptors.response.use(

    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !["login/", "logout/", "token/refresh/"].some((url) =>
                originalRequest.url.includes(url)
            )
        ) {

            originalRequest._retry = true;

            try {
                await api.post("token/refresh/");
                return api(originalRequest);

            } catch {
                window.location.href = "/login";
            }

        }

        return Promise.reject(error);

    }

);

export default api;