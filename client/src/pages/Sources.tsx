import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, FolderOpen, Plus } from "lucide-react";

import { getSources } from "../services/source";
import { useAuth } from "../context/AuthContext";

import SourceCard from "../components/SourceCard";
import InputField from "../components/InputField";
import Button from "../components/Button";

import type Source from "../types/Source";

function Sources() {

    const [sources, setSources] = useState<Source[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const { token } = useAuth();

    async function fetchSources() {

        if (!token) {

            setError("Not authenticated.");
            setLoading(false);
            return;

        }

        try {

            setError("");

            const data = await getSources(token);

            setSources(data);

        } catch (err) {

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchSources();

    }, [token]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <h1 className="text-2xl font-semibold">
                    Loading...
                </h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <h1 className="text-xl text-red-600">
                    {error}
                </h1>
            </div>
        );
    }

    const filteredSources = sources.filter(source =>
        source.source_name
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    return (

        <div className="min-h-screen bg-slate-50">

            <main className="mx-auto max-w-7xl p-8">

                {/* Header */}

                <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                    <div>

                        <Link
                            to="/dashboard"
                            className="mb-3 inline-block text-sm font-medium text-indigo-600 hover:underline"
                        >
                            ← Dashboard
                        </Link>

                        <h1 className="text-4xl font-bold text-slate-900">

                            My Sources

                        </h1>

                        <p className="mt-2 text-slate-500">

                            Manage your uploaded study materials.

                        </p>

                    </div>

                    <Link to="/sources/upload">

                        <Button>

                            <div className="flex items-center gap-2">

                                <Plus size={18} />

                                Upload Source

                            </div>

                        </Button>

                    </Link>

                </div>

                {/* Search */}

                <div className="mb-8">

                    <div className="relative max-w-lg">

                        <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2">

                            <Search
                                size={18}
                                className="text-slate-400"
                            />

                        </div>

                        <InputField
                            type="text"
                            placeholder="Search your sources..."
                            value={search}
                            onChange={setSearch}
                            className="pl-10"
                        />

                    </div>

                </div>

                {/* Sources */}

                {

                    sources.length === 0 ? (

                        <div className="rounded-2xl bg-white p-16 text-center shadow">

                            <FolderOpen
                                size={56}
                                className="mx-auto text-slate-400"
                            />

                            <h2 className="mt-6 text-2xl font-bold">

                                No Sources Yet

                            </h2>

                            <p className="mt-3 text-slate-500">

                                Upload your first document to start
                                generating AI-powered quizzes.

                            </p>

                            <Link
                                to="/sources/upload"
                            >

                                <Button
                                    className="mt-8"
                                >

                                    Upload Your First Source

                                </Button>

                            </Link>

                        </div>

                    ) : (

                        filteredSources.length === 0 ? (

                            <div className="rounded-2xl bg-white p-16 text-center shadow">

                                <Search
                                    size={48}
                                    className="mx-auto text-slate-400"
                                />

                                <h2 className="mt-6 text-2xl font-bold">

                                    No Matching Sources

                                </h2>

                                <p className="mt-2 text-slate-500">

                                    Try a different search term.

                                </p>

                            </div>

                        ) : (

                            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                                {

                                    filteredSources.map(source => (

                                        <SourceCard
                                            key={source.id}
                                            source={source}
                                            search={search}
                                        />

                                    ))

                                }

                            </div>

                        )

                    )

                }

            </main>

        </div>

    );

}

export default Sources;