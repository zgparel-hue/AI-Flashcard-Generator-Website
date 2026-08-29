import API_URL from "./api";

export default async function getMyUserInfo(token : string) {

    const response = await fetch(
    `${API_URL}/users/me`,
        {
            method : "GET",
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