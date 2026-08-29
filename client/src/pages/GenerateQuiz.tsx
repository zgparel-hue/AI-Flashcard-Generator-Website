import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";

import { generateQuiz } from "../services/quiz";
import { useAuth } from "../context/AuthContext";

function GenerateQuiz() {

    const { sourceId } = useParams();

    const [quizName, setQuizName] = useState("");
    const [difficulty, setDifficulty] = useState("mixed");
    const [formats, setFormats] = useState<string[]>([]);
    const [numberItems, setNumberItems] = useState(10);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const { token } = useAuth();


    function toggleFormat(format: string) {

        if (formats.includes(format)) {

            setFormats(
                formats.filter(f => f !== format)
            );

        } else {

            setFormats([
                ...formats,
                format
            ]);

        }

    }


    async function handleSubmit(e: React.FormEvent) {

        e.preventDefault();

        if (!token) {
            setError("Not authenticated.");
            return;
        }

        if (!sourceId) {
            setError("Invalid source.");
            return;
        }

        if (!quizName.trim()) {
            setError("Quiz name is required.");
            return;
        }

        if (formats.length === 0) {
            setError("Choose at least one question type.");
            return;
        }


        try {

            setLoading(true);
            setError("");

            const data = await generateQuiz(
                token,
                Number(sourceId),
                quizName,
                difficulty,
                formats,
                numberItems
            );

            navigate(`/quiz/${data.quizId}`);

        } catch (err) {

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setLoading(false);

        }

    }


    const questionTypes = [
        {
            value: "identification",
            label: "Identification"
        },
        {
            value: "multiple-choice",
            label: "Multiple Choice"
        },
        {
            value: "true/false",
            label: "True / False"
        },
        {
            value: "enumeration",
            label: "Enumeration"
        }
    ];


    const difficulties = [
        "mixed",
        "easy",
        "medium",
        "hard"
    ];


    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <div className="max-w-2xl mx-auto">

                <button
                    onClick={() => navigate(-1)}
                    className="
                        px-4
                        py-2
                        bg-gray-200
                        rounded-lg
                        hover:bg-gray-300
                    "
                >
                    ← Back
                </button>


                <div
                    className="
                        bg-white
                        rounded-xl
                        shadow-md
                        p-8
                    "
                >

                    <h1
                        className="
                            text-3xl
                            font-bold
                            mb-2
                            text-gray-800
                        "
                    >
                        Generate Quiz
                    </h1>


                    <p
                        className="
                            text-gray-500
                            mb-6
                        "
                    >
                        Customize your AI-generated quiz.
                    </p>


                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >


                        {/* Quiz Name */}

                        <div>

                            <label
                                className="
                                    block
                                    font-medium
                                    mb-2
                                    text-gray-700
                                "
                            >
                                Quiz Name
                            </label>


                            <input
                                type="text"
                                value={quizName}
                                onChange={(e) => setQuizName(e.target.value)}
                                placeholder="Enter quiz name"
                                className="
                                    w-full
                                    border
                                    rounded-lg
                                    px-4
                                    py-2
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "
                            />

                        </div>



                        {/* Difficulty */}

                        <div>

                            <label
                                className="
                                    block
                                    font-medium
                                    mb-3
                                    text-gray-700
                                "
                            >
                                Difficulty
                            </label>


                            <div className="grid grid-cols-2 gap-3">

                                {
                                    difficulties.map(level => (

                                        <label
                                            key={level}
                                            className="
                                                flex
                                                items-center
                                                gap-2
                                                border
                                                rounded-lg
                                                px-4
                                                py-2
                                                cursor-pointer
                                                hover:bg-gray-50
                                            "
                                        >

                                            <input
                                                type="radio"
                                                name="difficulty"
                                                value={level}
                                                checked={difficulty === level}
                                                onChange={(e) =>
                                                    setDifficulty(e.target.value)
                                                }
                                            />

                                            <span className="capitalize">
                                                {level}
                                            </span>

                                        </label>

                                    ))
                                }

                            </div>

                        </div>



                        {/* Question Types */}

                        <div>

                            <label
                                className="
                                    block
                                    font-medium
                                    mb-3
                                    text-gray-700
                                "
                            >
                                Question Types
                            </label>


                            <div className="space-y-2">

                                {
                                    questionTypes.map(type => (

                                        <label
                                            key={type.value}
                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                border
                                                rounded-lg
                                                px-4
                                                py-2
                                                cursor-pointer
                                                hover:bg-gray-50
                                            "
                                        >

                                            <input
                                                type="checkbox"
                                                checked={
                                                    formats.includes(type.value)
                                                }
                                                onChange={() =>
                                                    toggleFormat(type.value)
                                                }
                                            />


                                            <span>
                                                {type.label}
                                            </span>

                                        </label>

                                    ))
                                }

                            </div>

                        </div>



                        {/* Number of Questions */}

                        <div>

                            <label
                                className="
                                    block
                                    font-medium
                                    mb-2
                                    text-gray-700
                                "
                            >
                                Number of Questions
                            </label>


                            <input
                                type="number"
                                min={1}
                                max={100}
                                value={numberItems}
                                onChange={(e) =>
                                    setNumberItems(
                                        Number(e.target.value)
                                    )
                                }
                                className="
                                    w-full
                                    border
                                    rounded-lg
                                    px-4
                                    py-2
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "
                            />

                        </div>



                        {
                            error && (

                                <div
                                    className="
                                        bg-red-100
                                        text-red-700
                                        px-4
                                        py-3
                                        rounded-lg
                                    "
                                >
                                    {error}
                                </div>

                            )
                        }



                        <button
                            type="submit"
                            disabled={loading}
                            className="
                                w-full
                                bg-blue-600
                                text-white
                                py-3
                                rounded-lg
                                font-semibold
                                hover:bg-blue-700
                                transition
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                            "
                        >

                            {
                                loading
                                    ? "Generating..."
                                    : "Generate Quiz"
                            }

                        </button>


                    </form>


                </div>


            </div>


        </div>

    );

}


export default GenerateQuiz;