import { Link } from "react-router-dom";

import {
    FileText,
    BrainCircuit,
    CircleHelp,
    ChartColumn
} from "lucide-react";

export default function Landing() {

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Navbar */}
            <nav className="border-b bg-white shadow-sm">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

                    <h1 className="text-2xl font-bold text-indigo-600">
                        MFast
                    </h1>

                    <div className="flex gap-4">

                        <Link to="/login">
                            <button className="rounded-lg px-5 py-2 font-medium transition hover:bg-slate-100">
                                Login
                            </button>
                        </Link>

                        <Link to="/register">
                            <button className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white transition hover:bg-indigo-700">
                                Register
                            </button>
                        </Link>

                    </div>

                </div>

            </nav>

            {/* Hero */}
            <section className="mx-auto flex max-w-7xl flex-col items-center px-8 py-24 text-center">

                <h1 className="max-w-4xl text-6xl font-extrabold tracking-tight text-slate-900">

                    MFast

                </h1>

                <p className="mt-4 text-2xl font-semibold text-indigo-600">

                    AI Flashcard & Quiz Generator

                </p>

                <p className="mt-6 max-w-2xl text-lg text-slate-600">

                    Upload your notes, PDFs, PowerPoints, documents,
                    or websites and let AI instantly generate quizzes
                    and flashcards to help you study more efficiently.

                </p>

                <div className="mt-10 flex gap-5">

                    <Link to="/register">

                        <button className="rounded-xl bg-indigo-600 px-7 py-3 text-lg font-semibold text-white shadow transition hover:scale-105 hover:bg-indigo-700">

                            Get Started

                        </button>

                    </Link>

                    <Link to="/login">

                        <button className="rounded-xl border border-slate-300 bg-white px-7 py-3 text-lg font-semibold transition hover:bg-slate-100">

                            Login

                        </button>

                    </Link>

                </div>

            </section>

            {/* Features */}
            <section className="mx-auto max-w-7xl px-8 pb-24">

                <h2 className="mb-10 text-center text-3xl font-bold">

                    Features

                </h2>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="mb-4 text-4xl">
                            <FileText
                                size={42}
                                className="text-indigo-600"
                            />
                        </div>

                        <h3 className="mb-2 text-xl font-semibold">
                            Upload Sources
                        </h3>

                        <p className="text-slate-600">
                            Upload text, PDFs, documents, websites, or files for AI analysis.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="mb-4 text-4xl">
                            <BrainCircuit
                                size={42}
                                className="text-indigo-600"
                            />
                        </div>

                        <h3 className="mb-2 text-xl font-semibold">
                            AI Quiz Generation
                        </h3>

                        <p className="text-slate-600">
                            Generate quizzes and flashcards automatically using AI.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="mb-4 text-4xl">
                            <CircleHelp
                                size={42}
                                className="text-indigo-600"
                            />
                        </div>

                        <h3 className="mb-2 text-xl font-semibold">
                            Multiple Question Types
                        </h3>

                        <p className="text-slate-600">
                            Identification, Multiple Choice, True/False, and Enumeration.
                        </p>

                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="mb-4 text-4xl">
                            <ChartColumn
                                size={42}
                                className="text-indigo-600"
                            />
                        </div>

                        <h3 className="mb-2 text-xl font-semibold">
                            Track Progress
                        </h3>

                        <p className="text-slate-600">
                            Monitor completed quizzes and review previous results.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
}