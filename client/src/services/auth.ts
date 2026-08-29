import API_URL from "./api";

export async function loginUser(
    username: string,
    password: string
) {
    const response = await fetch(
        `${API_URL}/users/login`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function registerUser(
    username: string,
    password: string
) {
    const response = await fetch(
        `${API_URL}/users/register`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username,
                password
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        console.error("Registration failed.");
        throw new Error(data.message);
    }

    return await loginUser(username, password);
}

export async function verifyToken(token: string) {

    const response = await fetch(
        `${API_URL}/users/me`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    if (!response.ok) {
        throw new Error("Invalid token.");
    }

    return await response.json();

}