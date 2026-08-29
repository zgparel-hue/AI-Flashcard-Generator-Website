import API_URL from "./api";

export async function getDashboardStats(
    token: string
) {

    const response = await fetch(
        `${API_URL}/dashboard`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}