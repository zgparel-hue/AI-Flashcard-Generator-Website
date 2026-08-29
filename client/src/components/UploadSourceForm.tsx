import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "./Button";

import {
    FileText,
    Globe,
    FileUp
} from "lucide-react";

import {
    uploadTextSource,
    uploadUrlSource,
    uploadFileSource
} from "../services/source";

interface UploadSourceFormProps {
    onSuccess: () => void;
}

export default function UploadSourceForm({
    onSuccess,
}: UploadSourceFormProps) {

    const { token } = useAuth();

    const [sourceName, setSourceName] = useState("");
    const [sourceText, setSourceText] = useState("");
    const [url, setUrl] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [sourceType, setSourceType] = useState<"text" | "url" | "file">("text");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {

        e.preventDefault();

        if (!token) {
            setError("Not authenticated.");
            return;
        }

        if (!sourceName) {
            setError("Source name is required.");
            return;
        }

        try {

            setLoading(true);
            setError("");

            switch (sourceType) {

                case "text":

                    if (!sourceText) {
                        throw new Error("Text is required.");
                    }

                    await uploadTextSource(
                        token,
                        sourceName,
                        sourceText
                    );

                    break;

                case "url":

                    if (!url) {
                        throw new Error("URL is required.");
                    }

                    await uploadUrlSource(
                        token,
                        sourceName,
                        url
                    );

                    break;

                case "file":

                    if (!file) {
                        throw new Error("Please choose a file.");
                    }

                    await uploadFileSource(
                        token,
                        sourceName,
                        file
                    );

                    break;
            }

            setSourceName("");
            setSourceText("");
            setUrl("");
            setFile(null);
            setSourceType("text");

            onSuccess();

        } catch (err) {

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setLoading(false);

        }
    }

    return (

        <div>

        {/* Source Type Tabs */}

            <div className="mb-8 grid grid-cols-3 gap-3">

                <button
                    type="button"
                    onClick={() => {

                        setSourceType("text");
                        setError("");

                    }}
                    className={`
                        rounded-xl
                        border
                        p-4
                        font-semibold
                        transition
                        ${
                            sourceType === "text"
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-300 bg-white hover:bg-slate-100"
                        }
                    `}
                >
                    
                    <span className="flex items-center justify-center gap-2">
                        <FileText size={20} />
                        Text
                    </span>

                </button>

                <button
                    type="button"
                    onClick={() => {

                        setSourceType("url");
                        setError("");

                    }}
                    className={`
                        rounded-xl
                        border
                        p-4
                        font-semibold
                        transition
                        ${
                            sourceType === "url"
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-300 bg-white hover:bg-slate-100"
                        }
                    `}
                >

                    <span className="flex items-center justify-center gap-2">
                        <Globe size={20} />
                        URL
                    </span>

                </button>

                <button
                    type="button"
                    onClick={() => {

                        setSourceType("file");
                        setError("");

                    }}
                    className={`
                        rounded-xl
                        border
                        p-4
                        font-semibold
                        transition
                        ${
                            sourceType === "file"
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-300 bg-white hover:bg-slate-100"
                        }
                    `}
                >

                    <span className="flex items-center justify-center gap-2">
                        <FileUp size={20} />
                        File
                    </span>

                </button>

            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
            >

                {/* Source Name */}

                <div>

                    <label className="mb-2 block font-semibold text-slate-700">

                        Source Name

                    </label>

                    <input
                        type="text"
                        placeholder="e.g. CMSC 131 Lecture 1"
                        value={sourceName}
                        onChange={(e) =>
                            setSourceName(e.target.value)
                        }
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            px-4
                            py-3
                            outline-none
                            transition
                            focus:border-indigo-500
                            focus:ring-2
                            focus:ring-indigo-200
                        "
                    />

                </div>

                {/* Source Content */}

                {
                    sourceType === "text" && (

                        <div>

                            <label className="mb-2 block font-semibold text-slate-700">

                                Study Material

                            </label>

                            <textarea
                                rows={12}
                                placeholder="Paste your notes, lecture slides, textbook excerpts, or any study material here..."
                                value={sourceText}
                                onChange={(e) =>
                                    setSourceText(e.target.value)
                                }
                                className="
                                    w-full
                                    resize-none
                                    rounded-xl
                                    border
                                    border-slate-300
                                    px-4
                                    py-3
                                    outline-none
                                    transition
                                    focus:border-indigo-500
                                    focus:ring-2
                                    focus:ring-indigo-200
                                "
                            />

                            <p className="mt-2 text-sm text-slate-500">

                                Tip: Larger and well-formatted text usually produces better quizzes.

                            </p>

                        </div>

                    )
                }

                {
                    sourceType === "url" && (

                        <div>

                            <label className="mb-2 block font-semibold text-slate-700">

                                Website URL

                            </label>

                            <input
                                type="url"
                                placeholder="https://example.com/article"
                                value={url}
                                onChange={(e) =>
                                    setUrl(e.target.value)
                                }
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-slate-300
                                    px-4
                                    py-3
                                    outline-none
                                    transition
                                    focus:border-indigo-500
                                    focus:ring-2
                                    focus:ring-indigo-200
                                "
                            />

                            <p className="mt-2 text-sm text-slate-500">

                                We'll extract the readable content from this webpage.

                            </p>

                        </div>

                    )
                }

                {
                    sourceType === "file" && (

                        <div>

                            <label className="mb-2 block font-semibold text-slate-700">

                                Upload File

                            </label>

                            <label
                                className="
                                    flex
                                    cursor-pointer
                                    flex-col
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    border-2
                                    border-dashed
                                    border-slate-300
                                    bg-slate-50
                                    p-10
                                    text-center
                                    transition
                                    hover:border-indigo-500
                                    hover:bg-indigo-50
                                "
                            >

                                <div className="text-5xl">

                                    📄

                                </div>

                                <p className="mt-4 text-lg font-semibold text-slate-700">

                                    Click to choose a file

                                </p>

                                <p className="mt-1 text-sm text-slate-500">

                                    PDF, DOCX, PPTX or TXT

                                </p>

                                {

                                    file && (

                                        <div className="mt-6 rounded-lg bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">

                                            {file.name}

                                        </div>

                                    )

                                }

                                <input
                                    type="file"
                                    accept=".pdf,.docx,.pptx,.txt"
                                    className="hidden"
                                    onChange={(e) =>
                                        setFile(e.target.files?.[0] ?? null)
                                    }
                                />

                            </label>

                        </div>

                    )
                }

                {/* Error Message */}

                {
                    error && (

                        <div
                            className="
                                rounded-xl
                                border
                                border-red-200
                                bg-red-50
                                px-4
                                py-3
                                text-sm
                                font-medium
                                text-red-600
                            "
                        >

                            {error}

                        </div>

                    )
                }


                {/* Submit Button */}

                <div className="flex justify-end pt-4">

                    <Button
                        type="submit"
                        loading={loading}
                        disabled={loading}
                    >

                        {
                            loading
                                ? "Uploading..."
                                : "Upload Source"
                        }

                    </Button>

                </div>

            </form>

        </div>

    );
}