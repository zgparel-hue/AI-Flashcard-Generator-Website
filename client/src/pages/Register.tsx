import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    BookOpen,
    Zap,
    Target
} from "lucide-react";

import InputField from "../components/InputField";
import Button from "../components/Button";

import { registerUser } from "../services/auth";
import { useAuth } from "../context/AuthContext";

export default function Register() {

    const { login } = useAuth();

    const [username, setUsername] = useState("");
    const [password1, setPassword1] = useState("");
    const [password2, setPassword2] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleRegister() {

        if (!username || !password1 || !password2) {

            setError("Please fill in all fields.");
            return;

        }

        if (password1 !== password2) {

            setPassword1("");
            setPassword2("");

            setError("Passwords do not match.");

            return;

        }

        try {

            setLoading(true);
            setError("");

            const result = await registerUser(
                username,
                password1
            );

            login(result.token);

            navigate("/dashboard");

        } catch (err) {

            setPassword1("");
            setPassword2("");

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

                    Create an account and start generating
                    AI-powered quizzes and flashcards from
                    your learning materials.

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
                        handleRegister();

                    }}
                >

                    <Link
                        to="/"
                        className="mb-8 inline-block text-sm font-medium text-indigo-600 hover:underline"
                    >
                        ← Back to Home
                    </Link>

                    <h1 className="mt-4 text-3xl font-bold text-slate-900">

                        Create an Account

                    </h1>

                    <p className="mb-8 mt-2 text-slate-500">

                        Create your MFast account to start studying smarter.

                    </p>

                    <InputField
                        label="Username"
                        type="text"
                        placeholder="Choose a username"
                        value={username}
                        onChange={setUsername}
                        required
                    />

                    <div className="mt-5">

                        <InputField
                            label="Password"
                            type="password"
                            placeholder="Create a password"
                            value={password1}
                            onChange={setPassword1}
                            required
                        />

                    </div>

                    <div className="mt-5">

                        <InputField
                            label="Confirm Password"
                            type="password"
                            placeholder="Confirm your password"
                            value={password2}
                            onChange={setPassword2}
                            required
                        />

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

                            Register

                        </Button>

                    </div>

                    <div className="mt-8 text-center text-slate-500">

                        Already have an account?

                        <Link
                            to="/login"
                            className="ml-2 font-semibold text-indigo-600 hover:underline"
                        >

                            Login

                        </Link>

                    </div>

                </form>

            </div>

        </div>

    );

}