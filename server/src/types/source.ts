export interface Source {
    id: number;
    user_id: number;
    source_type: "text" | "url" | "file";
    source_name: string;
    source_text: string | null;
    url: string | null;
    file_data: Buffer | null;
    mime_type: string | null;
}