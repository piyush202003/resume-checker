
const API_URL = import.meta.env.SERVER_URL

export async function getCsrfToken() {
    // Ask Django to set the CSRF cookie
    const response = await fetch(`${API_URL}/api/auth/csrf/`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Unable to initialize CSRF protection");
    }

    // Read the CSRF cookie
    const csrfCookie = document.cookie
        .split("; ")
        .find(row => row.startsWith("csrftoken="));

    if (!csrfCookie) {
        throw new Error("CSRF cookie was not found");
    }

    return decodeURIComponent(csrfCookie.split("=")[1]);
}
