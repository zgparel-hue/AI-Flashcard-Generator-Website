import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    Eye,
    EyeOff,
    BookOpen,
    Zap,
    Target
} from "lucide-react";

import InputField from "../components/InputField";
import Button from "../components/Button";

import { loginUser } from "../services/auth";
import { useAuth } from "../context/AuthContext";

export default function Login() {

    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleLogin() {

        if (!username || !password) {
            setError("Please fill in all fields.");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const result = await loginUser(
                username,
                password
            );

            login(result.token);

            navigate("/dashboard");

        } catch (err) {

            setPassword("");

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="flex min-h-screen bg-slate-50">

            {/* Left Side */}

            <div className="hidden w-1/2 flex-col justify-center bg-indigo-600 p-16 text-white lg:flex">

                <h1 className="text-5xl font-extrabold">

                    MFast

                </h1>

                <p className="mt-6 text-xl leading-relaxed text-indigo-100">

                    Generate AI-powered quizzes and flashcards
                    from your notes, PDFs, PowerPoints,
                    documents, and websites.

                </p>

                <div className="mt-10 space-y-5 rounded-2xl bg-indigo-500/30 p-6">

                    <div className="flex items-center gap-3">

                        <BookOpen size={22} />

                        <span className="font-medium">
                            Study smarter.
                        </span>

                    </div>

                    <div className="flex items-center gap-3">

                        <Zap size={22} />

                        <span className="font-medium">
                            Learn faster.
                        </span>

                    </div>

                    <div className="flex items-center gap-3">

                        <Target size={22} />

                        <span className="font-medium">
                            Remember more.
                        </span>

                    </div>

                </div>

            </div>

            {/* Right Side */}

            <div className="flex w-full items-center justify-center p-8 lg:w-1/2">

                <form
                    className="
                        w-full
                        max-w-md
                        rounded-2xl
                        bg-white
                        p-10
                        shadow-xl
                        transition
                        duration-300
                        hover:shadow-2xl
                    "
                    onSubmit={(e) => {

                        e.preventDefault();
                        handleLogin();

                    }}
                >

                    <Link
                        to="/"
                        className="mb-8 inline-block text-sm font-medium text-indigo-600 hover:underline"
                    >
                        ← Back to Home
                    </Link>

                    <h1 className="mt-4 text-3xl font-bold text-slate-900">

                        Welcome Back

                    </h1>

                    <p className="mb-8 mt-2 text-slate-500">

                        Login to continue using MFast.

                    </p>

                    <InputField
                        label="Username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={setUsername}
                        required
                    />

                    <div className="mt-5 flex items-end">

                        <div className="flex-1">

                            <InputField
                                label="Password"
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Enter your password"
                                value={password}
                                onChange={setPassword}
                                required
                            />

                        </div>

                        <Button
                            type="button"
                            variant="secondary"
                            disabled={loading}
                            className="ml-3 px-3 py-3"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >

                            {
                                showPassword
                                    ? <Eye size={20} />
                                    : <EyeOff size={20} />
                            }

                        </Button>

                    </div>

                    {

                        error && (

                            <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">

                                {error}

                            </p>

                        )

                    }

                    <div className="mt-6">

                        <Button
                            type="submit"
                            loading={loading}
                            fullWidth
                        >

                            Login

                        </Button>

                    </div>

                    <div className="mt-8 text-center text-slate-500">

                        Don't have an account?

                        <Link
                            to="/register"
                            className="ml-2 font-semibold text-indigo-600 hover:underline"
                        >

                            Register

                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

}