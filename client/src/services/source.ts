import API_URL from "./api";

export async function getSources(token: string) {

    const response = await fetch(
    `${API_URL}/sources`,
        {
            method: "GET",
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

export async function uploadTextSource(
    token: string,
    source_name: string,
    source_text: string
) {

    const formData = new FormData();

    formData.append("source_type", "text");
    formData.append("source_name", source_name);
    formData.append("source_text", source_text);

    const response = await fetch(
        `${API_URL}/sources`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function uploadFileSource(
    token: string,
    source_name: string,
    file : File
) {

    const formData = new FormData();

    formData.append("source_type", "file");
    formData.append("source_name", source_name);
    formData.append("file", file);

    const response = await fetch(
        `${API_URL}/sources`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function uploadUrlSource(
    token: string,
    source_name: string,
    url : string
) {

    const formData = new FormData();

    formData.append("source_type", "url");
    formData.append("source_name", source_name);
    formData.append("url", url);

    const response = await fetch(
        `${API_URL}/sources`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`
            },
            body: formData
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}

export async function getSource(
    token: string,
    sourceId: number
) {

    const response = await fetch(
        `${API_URL}/sources/${sourceId}`,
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

export async function getSourceText(
    token: string,
    sourceId: number
) {

    const response = await fetch(
        `${API_URL}/sources/${sourceId}/text`,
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

export async function getSourceUrl(
    token: string,
    sourceId: number
) {

    const response = await fetch(
        `${API_URL}/sources/${sourceId}/url`,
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

export function getSourceFileUrl(
    token: string,
    sourceId: number
) {
    return `${API_URL}/sources/${sourceId}/file?token=${token}`;
}

export async function deleteSource(
    token: string,
    sourceId: number
) {

    const response = await fetch(
        `${API_URL}/sources/${sourceId}`,
        {
            method: "DELETE",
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


