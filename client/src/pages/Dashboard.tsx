import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import getMyUserInfo from "../services/user";
import { useAuth } from "../context/AuthContext";
import { getDashboardStats } from "../services/dashboard";
import Button from "../components/Button";

import type DashboardStatistic from "../types/DashboardStatistic";
import type User from "../types/User";

function Dashboard() {

    const [user, setUser] = useState<User | null>(null);
    const [stats, setStats] = useState<DashboardStatistic | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { token, logout } = useAuth();

    useEffect(() => {

         async function fetchDashboard() {

            if (!token) {

                setError("Not authenticated.");
                setLoading(false);
                return;

            }

            try {

                const data = await getDashboardStats(token);

                setStats(data);

            } catch (err) {

                if (err instanceof Error) {
                    setError(err.message);
                }

            } finally {

                setLoading(false);

            }

        }

        async function fetchUser() {

            if (!token) {
                setError("Not authenticated.");
                setLoading(false);
                return;
            }

            try {

                setError("");

                const userData = await getMyUserInfo(token);

                setUser(userData);

            } catch (err) {

                setUser(null);

                if (err instanceof Error) {
                    setError(err.message);
                }

                console.error(err);

            } finally {

                setLoading(false);

            }
        }

        fetchUser();
        fetchDashboard();

    }, [token]);

    if (loading) {
        return <h1>Loading...</h1>;
    }

    if (error) {
        return <h1>{error}</h1>;
    }

    if (!user) {
        return <h1>No user found.</h1>;
    }

    if (!stats) {
        return <h1>No statistics.</h1>;
    }

    return (

        <div className="min-h-screen bg-slate-50">

            {/* Header */}

            <header className="border-b bg-white shadow-sm">

                <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">

                    <div>

                        <h1 className="text-3xl font-bold text-indigo-600">

                            MFast

                        </h1>

                        <p className="text-slate-500">

                            AI Flashcard & Quiz Generator

                        </p>

                    </div>

                    <Button
                        variant="danger"
                        onClick={logout}
                    >

                        Logout

                    </Button>

                </div>

            </header>

            <main className="mx-auto max-w-7xl p-8">

                {/* Welcome */}

                <div className="mb-10">

                    <h2 className="text-4xl font-bold text-slate-900">

                        Welcome back,
                        <span className="text-indigo-600">
                            {" "}{user.username}
                        </span>

                    </h2>

                    <p className="mt-2 text-slate-500">

                        Here's an overview of your learning progress.

                    </p>

                </div>

                {/* Statistics */}

                <section>

                    <h2 className="mb-6 text-2xl font-bold">

                        Statistics

                    </h2>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

                        <div className="rounded-2xl bg-white p-6 shadow">

                            <h3 className="text-sm font-medium text-slate-500">

                                Sources

                            </h3>

                            <p className="mt-3 text-4xl font-bold">

                                {stats.sources}

                            </p>

                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow">

                            <h3 className="text-sm font-medium text-slate-500">

                                Quizzes

                            </h3>

                            <p className="mt-3 text-4xl font-bold">

                                {stats.quizzes}

                            </p>

                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow">

                            <h3 className="text-sm font-medium text-slate-500">

                                Completed

                            </h3>

                            <p className="mt-3 text-4xl font-bold text-emerald-600">

                                {stats.completed_quizzes}

                            </p>

                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow">

                            <h3 className="text-sm font-medium text-slate-500">

                                Average Score

                            </h3>

                            <p className="mt-3 text-4xl font-bold text-indigo-600">

                                {stats.average_score}%

                            </p>

                        </div>

                    </div>

                </section>

                {/* Quick Actions */}

                <section className="mt-12">

                    <h2 className="mb-6 text-2xl font-bold">

                        Quick Actions

                    </h2>

                    <div className="flex flex-wrap gap-4">

                        <Link to="/sources">

                            <Button>

                                My Sources

                            </Button>

                        </Link>

                        <Link to="/sources/upload">

                            <Button
                                variant="success"
                            >

                                Upload Source

                            </Button>

                        </Link>

                    </div>

                </section>

                {/* Account + Detailed Stats */}

                <section className="mt-12 grid gap-8 lg:grid-cols-2">

                    <div className="rounded-2xl bg-white p-8 shadow">

                        <h2 className="mb-5 text-2xl font-bold">

                            Account

                        </h2>

                        <div className="space-y-3">

                            <p>

                                <span className="font-semibold">

                                    Username:

                                </span>{" "}

                                {user.username}

                            </p>

                            <p>

                                <span className="font-semibold">

                                    User ID:

                                </span>{" "}

                                {user.id}

                            </p>

                            <p>

                                <span className="font-semibold">

                                    Joined:

                                </span>{" "}

                                {new Date(user.created_at).toLocaleDateString()}

                            </p>

                        </div>

                    </div>

                    <div className="rounded-2xl bg-white p-8 shadow">

                        <h2 className="mb-5 text-2xl font-bold">

                            Performance

                        </h2>

                        <div className="space-y-3">

                            <p>

                                <span className="font-semibold">

                                    Best Score:

                                </span>{" "}

                                {stats.best_score}%

                            </p>

                            <p>

                                <span className="font-semibold">

                                    Questions Answered:

                                </span>{" "}

                                {stats.questions_answered}

                            </p>

                            <p>

                                <span className="font-semibold">

                                    Correct Answers:

                                </span>{" "}

                                <span className="text-emerald-600">

                                    {stats.correct_answers}

                                </span>

                            </p>

                            <p>

                                <span className="font-semibold">

                                    Wrong Answers:

                                </span>{" "}

                                <span className="text-red-600">

                                    {stats.wrong_answers}

                                </span>

                            </p>

                        </div>

                    </div>

                </section>

            </main>

        </div>

    );
}

export default Dashboard;