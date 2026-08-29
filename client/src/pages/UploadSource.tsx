import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Upload } from "lucide-react";

import UploadSourceForm from "../components/UploadSourceForm";

export default function UploadSource() {

    const navigate = useNavigate();

    return (

        <div className="min-h-screen bg-slate-50">

            <main className="mx-auto max-w-4xl p-8">

                <Link
                    to="/sources"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600 transition hover:text-indigo-800"
                >

                    <ArrowLeft size={18} />

                    Back to Sources

                </Link>

                <div className="rounded-2xl bg-white p-8 shadow">

                    <div className="mb-8 flex items-center gap-4">

                        <div className="rounded-xl bg-indigo-100 p-4 text-indigo-600">

                            <Upload size={30} />

                        </div>

                        <div>

                            <h1 className="text-3xl font-bold text-slate-900">

                                Upload Source

                            </h1>

                            <p className="mt-2 text-slate-500">

                                Upload a file, paste a URL, or enter text to
                                generate AI-powered quizzes and flashcards.

                            </p>

                        </div>

                    </div>

                    <UploadSourceForm
                        onSuccess={() => navigate("/sources")}
                    />

                </div>

            </main>

        </div>

    );

}