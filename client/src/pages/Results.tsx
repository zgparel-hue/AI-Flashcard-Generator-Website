import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getQuizResults } from "../services/results";

import type QuizResults from "../types/QuizResults";


export default function Results() {

    const navigate = useNavigate();

    const { id } = useParams();
    const { token } = useAuth();

    const [results, setResults] =
        useState<QuizResults | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");



    useEffect(() => {

        async function fetchResults() {

            if (!token || !id) {

                setError("Invalid request.");
                setLoading(false);
                return;

            }


            try {

                const data = await getQuizResults(
                    token,
                    Number(id)
                );

                setResults(data);


            } catch (err) {

                if (err instanceof Error) {
                    setError(err.message);
                }

            } finally {

                setLoading(false);

            }

        }


        fetchResults();


    }, [token, id]);



    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <p className="text-gray-600 text-lg">
                    Loading results...
                </p>

            </div>

        );

    }



    if (error) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <div
                    className="
                        bg-red-100
                        text-red-700
                        px-6
                        py-4
                        rounded-lg
                    "
                >
                    {error}
                </div>

            </div>

        );

    }



    if (!results) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <p className="text-gray-600">
                    No results found.
                </p>

            </div>

        );

    }



    const percentage =
        Math.round(
            (results.score / results.total) * 100
        );



    return (

        <div className="min-h-screen bg-gray-100 p-6">


            <div className="max-w-4xl mx-auto">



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




                {/* Summary Card */}

                <div
                    className="
                        bg-white
                        rounded-xl
                        shadow-md
                        p-8
                        mb-6
                        text-center
                    "
                >


                    <h1
                        className="
                            text-3xl
                            font-bold
                            text-gray-800
                            mb-4
                        "
                    >
                        {results.quizName}
                    </h1>



                    <div
                        className="
                            text-5xl
                            font-bold
                            text-blue-600
                            mb-3
                        "
                    >
                        {percentage}%
                    </div>



                    <p
                        className="
                            text-gray-600
                            text-lg
                        "
                    >
                        Score: {results.score} / {results.total}
                    </p>


                </div>





                {/* Questions */}

                <div className="space-y-5">


                    {
                        results.questions.map(question => (

                            <div
                                key={question.id}
                                className="
                                    bg-white
                                    rounded-xl
                                    shadow-sm
                                    p-6
                                    border
                                "
                            >


                                <div className="mb-4">


                                    {
                                        question.status === "correct"

                                            ? (

                                                <span
                                                    className="
                                                        inline-block
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        bg-green-100
                                                        text-green-700
                                                        font-medium
                                                    "
                                                >
                                                    ✅ Correct
                                                </span>

                                            )

                                            : (

                                                <span
                                                    className="
                                                        inline-block
                                                        px-3
                                                        py-1
                                                        rounded-full
                                                        bg-red-100
                                                        text-red-700
                                                        font-medium
                                                    "
                                                >
                                                    ❌ Wrong
                                                </span>

                                            )
                                    }


                                </div>




                                <p
                                    className="
                                        text-gray-800
                                        mb-4
                                    "
                                >

                                    <strong>
                                        Question:
                                    </strong>{" "}

                                    {question.question}

                                </p>





                                <div className="space-y-3">


                                    <div
                                        className="
                                            bg-gray-50
                                            rounded-lg
                                            p-3
                                        "
                                    >

                                        <strong>
                                            Your Answer:
                                        </strong>

                                        <p className="mt-1 text-gray-700">

                                            {
                                                question.userAnswers.length > 0
                                                    ? question.userAnswers.join(", ")
                                                    : "No answer"
                                            }

                                        </p>

                                    </div>




                                    <div
                                        className="
                                            bg-blue-50
                                            rounded-lg
                                            p-3
                                        "
                                    >

                                        <strong>
                                            Correct Answer:
                                        </strong>


                                        <p className="mt-1 text-gray-700">

                                            {
                                                question.correctAnswers.join(", ")
                                            }

                                        </p>

                                    </div>



                                </div>


                            </div>


                        ))
                    }


                </div>



            </div>


        </div>

    );

}