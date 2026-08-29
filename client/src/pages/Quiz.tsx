import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getQuiz, updateQuizName } from "../services/quiz";

import type Quiz from "../types/Quiz";


export default function Quiz() {

    const { id } = useParams();

    const { token } = useAuth();


    const [quiz, setQuiz] = useState<Quiz | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    const [editingName, setEditingName] = useState(false);
    const [newQuizName, setNewQuizName] = useState("");

    const [savingName, setSavingName] = useState(false);



    async function handleRenameQuiz() {

        if (!token || !quiz) {
            return;
        }


        if (!newQuizName.trim()) {

            setError("Quiz name cannot be empty.");
            return;

        }


        try {

            setSavingName(true);
            setError("");


            const updatedQuiz = await updateQuizName(
                token,
                quiz.id,
                newQuizName.trim()
            );


            setQuiz(updatedQuiz);

            setEditingName(false);


        } catch (err) {

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setSavingName(false);

        }

    }



    useEffect(() => {

        async function fetchQuiz() {


            if (!token || !id) {

                setError("Invalid request.");
                setLoading(false);

                return;

            }


            try {

                setError("");


                const data = await getQuiz(
                    token,
                    Number(id)
                );


                setQuiz(data);

                setNewQuizName(
                    data.quiz_name
                );


            } catch (err) {

                if (err instanceof Error) {
                    setError(err.message);
                }

            } finally {

                setLoading(false);

            }

        }


        fetchQuiz();


    }, [token, id]);





    if (loading) {

        return (

            <div className="
                min-h-screen
                bg-gray-100
                flex
                items-center
                justify-center
            ">

                <p className="text-gray-600 text-lg">
                    Loading quiz...
                </p>

            </div>

        );

    }





    if (error && !quiz) {

        return (

            <div className="
                min-h-screen
                bg-gray-100
                flex
                items-center
                justify-center
            ">

                <div className="
                    bg-red-100
                    text-red-700
                    px-6
                    py-4
                    rounded-lg
                ">

                    {error}

                </div>

            </div>

        );

    }





    if (!quiz) {

        return (

            <div className="
                min-h-screen
                bg-gray-100
                flex
                items-center
                justify-center
            ">

                <p>
                    Quiz not found.
                </p>

            </div>

        );

    }





    return (

        <div className="
            min-h-screen
            bg-gray-100
            p-6
        ">


            <div className="
                max-w-3xl
                mx-auto
            ">


                <Link to="/sources">

                    <button
                        className="
                            mb-6
                            px-4
                            py-2
                            bg-gray-200
                            rounded-lg
                            hover:bg-gray-300
                            transition
                        "
                    >
                        ← Back
                    </button>

                </Link>


                <div className="
                    bg-white
                    rounded-xl
                    shadow-md
                    p-8
                ">


                    {
                        editingName ? (

                            <div className="
                                flex
                                gap-3
                                mb-6
                            ">


                                <input
                                    value={newQuizName}
                                    onChange={(e) =>
                                        setNewQuizName(
                                            e.target.value
                                        )
                                    }
                                    className="
                                        flex-1
                                        border
                                        rounded-lg
                                        px-4
                                        py-2
                                        focus:outline-none
                                        focus:ring-2
                                        focus:ring-blue-500
                                    "
                                />



                                <button
                                    disabled={savingName}
                                    onClick={handleRenameQuiz}
                                    className="
                                        px-4
                                        py-2
                                        bg-blue-600
                                        text-white
                                        rounded-lg
                                        hover:bg-blue-700
                                        disabled:opacity-50
                                    "
                                >

                                    {
                                        savingName
                                            ? "Saving..."
                                            : "Save"
                                    }

                                </button>



                                <button
                                    disabled={savingName}
                                    onClick={() => {

                                        setNewQuizName(
                                            quiz.quiz_name
                                        );

                                        setEditingName(false);

                                    }}
                                    className="
                                        px-4
                                        py-2
                                        bg-gray-200
                                        rounded-lg
                                        hover:bg-gray-300
                                    "
                                >
                                    Cancel
                                </button>


                            </div>


                        ) : (

                            <div className="
                                flex
                                justify-between
                                items-center
                                mb-6
                            ">


                                <h1 className="
                                    text-3xl
                                    font-bold
                                    text-gray-800
                                ">
                                    {quiz.quiz_name}
                                </h1>



                                <button
                                    onClick={() =>
                                        setEditingName(true)
                                    }
                                    className="
                                        px-4
                                        py-2
                                        bg-blue-100
                                        text-blue-700
                                        rounded-lg
                                        hover:bg-blue-200
                                    "
                                >
                                    Edit
                                </button>


                            </div>

                        )
                    }




                    <hr className="mb-6" />




                    {
                        error && (

                            <div className="
                                bg-red-100
                                text-red-700
                                px-4
                                py-3
                                rounded-lg
                                mb-6
                            ">
                                {error}
                            </div>

                        )
                    }





                    <div className="
                        space-y-5
                        text-gray-700
                    ">



                        <div>

                            <strong>
                                Difficulty:
                            </strong>

                            <span className="
                                ml-2
                                capitalize
                                px-3
                                py-1
                                bg-gray-100
                                rounded-full
                                text-sm
                            ">
                                {quiz.difficulty_level}
                            </span>

                        </div>




                        <div>

                            <strong>
                                Question Types:
                            </strong>


                            <div className="
                                flex
                                flex-wrap
                                gap-2
                                mt-3
                            ">

                                {
                                    quiz.format.map(type => (

                                        <span
                                            key={type}
                                            className="
                                                px-3
                                                py-1
                                                bg-blue-100
                                                text-blue-700
                                                rounded-full
                                                text-sm
                                            "
                                        >
                                            {type}
                                        </span>

                                    ))
                                }

                            </div>


                        </div>




                        <p>

                            <strong>
                                Questions:
                            </strong>

                            <span className="ml-2">
                                {quiz.no_items}
                            </span>

                        </p>




                        <p>

                            <strong>
                                Created:
                            </strong>

                            <span className="ml-2">
                                {
                                    new Date(
                                        quiz.created_at
                                    ).toLocaleDateString()
                                }
                            </span>

                        </p>


                    </div>





                    <Link to={`/flashcards/${id}`}>

                        <button
                            className="
                                mt-8
                                w-full
                                py-3
                                bg-blue-600
                                text-white
                                rounded-lg
                                font-semibold
                                hover:bg-blue-700
                                transition
                            "
                        >
                            Start Quiz
                        </button>

                    </Link>



                </div>


            </div>


        </div>

    );

}