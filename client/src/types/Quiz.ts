export default interface Quiz {

    id: number;
    quiz_name: string;
    difficulty_level: string;
    format: string[];
    no_items: number;
    created_at: string;
    finished: boolean;
    score: number | null;

}