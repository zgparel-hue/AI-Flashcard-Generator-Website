import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { getFlashcards, updateFlashcardStatus } from "../services/flashcard";
import { updateQuizStatus } from "../services/quiz";

import type Flashcard from "../types/Flashcard";


export default function Flashcards() {

    const { id } = useParams();
    const { token } = useAuth();

    const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
    const [currentCard, setCurrentCard] = useState(0);

    const [answers, setAnswers] = useState<string[][]>([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [submitting, setSubmitting] = useState(false);

    const navigate = useNavigate();



    function updateAnswer(values: string[]) {

        setAnswers(prev => {

            const newAnswers = [...prev];

            newAnswers[currentCard] = values;

            return newAnswers;

        });

    }



    async function handleSubmitQuiz() {

        if (submitting) {
            return;
        }


        if (!window.confirm("Submit your quiz?")) {
            return;
        }


        let score = 0;

        setSubmitting(true);


        try {


            for (
                let index = 0;
                index < flashcards.length;
                index++
            ) {


                const card = flashcards[index];

                const userAnswers =
                    answers[index] ?? [];


                const normalizedUserAnswers =
                    userAnswers
                        .map(answer => answer.trim().toLowerCase())
                        .sort();


                const normalizedCardAnswers =
                    card.answers
                        .map(answer => answer.trim().toLowerCase())
                        .sort();



                const isCorrect =
                    normalizedUserAnswers.length === normalizedCardAnswers.length &&
                    normalizedUserAnswers.every(
                        (answer, i) =>
                            answer === normalizedCardAnswers[i]
                    );



                let userStatus = "wrong";


                if (isCorrect) {

                    score++;
                    userStatus = "correct";

                }



                if (!token || !card.id) {

                    setError("Invalid request.");
                    return;

                }



                await updateFlashcardStatus(
                    token,
                    userStatus,
                    userAnswers.map(answer => answer.trim()),
                    card.id
                );


            }



            if (!token || !id) {

                setError("Invalid request.");
                return;

            }



            await updateQuizStatus(
                token,
                Number(id),
                score
            );



            const percentage =
                Math.round(
                    score / flashcards.length * 100
                );



            alert(
                `You scored ${score}/${flashcards.length} (${percentage}%).`
            );


            navigate(`/results/${id}`);



        } catch(err) {

            if (err instanceof Error) {
                setError(err.message);
            }

        } finally {

            setSubmitting(false);

        }

    }



    useEffect(() => {

        async function fetchFlashcards() {


            if (!token || !id) {

                setError("Invalid request.");
                setLoading(false);
                return;

            }



            try {


                const data = await getFlashcards(
                    token,
                    Number(id)
                );


                setFlashcards(data);


                setAnswers(
                    new Array(data.length)
                        .fill(null)
                        .map(() => [])
                );



            } catch(err) {

                if (err instanceof Error) {
                    setError(err.message);
                }

            } finally {

                setLoading(false);

            }


        }


        fetchFlashcards();


    }, [token, id]);




    if (loading) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <p className="text-gray-600 text-lg">
                    Loading quiz...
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



    if (flashcards.length === 0) {

        return (

            <div className="min-h-screen flex items-center justify-center bg-gray-100">

                <p className="text-gray-600">
                    No flashcards.
                </p>

            </div>

        );

    }



    const card = flashcards[currentCard];

    const currentAnswer =
        answers[currentCard] ?? [];



    return (

        <div className="min-h-screen bg-gray-100 p-6">


            <div className="max-w-3xl mx-auto">


                <Link to={`/quiz/${id}`}>

                    <button
                        className="
                            mb-6
                            px-4
                            py-2
                            rounded-lg
                            bg-gray-200
                            hover:bg-gray-300
                            transition
                        "
                    >
                        ← Back
                    </button>

                </Link>




                <div
                    className="
                        bg-white
                        rounded-xl
                        shadow-md
                        p-8
                    "
                >



                    {/* Progress */}

                    <div className="mb-6">


                        <div
                            className="
                                flex
                                justify-between
                                text-sm
                                text-gray-600
                                mb-2
                            "
                        >

                            <span>
                                Question {currentCard + 1} / {flashcards.length}
                            </span>


                            <span>
                                {Math.round(
                                    ((currentCard + 1) /
                                    flashcards.length) * 100
                                )}%
                            </span>

                        </div>



                        <div
                            className="
                                w-full
                                bg-gray-200
                                rounded-full
                                h-2
                            "
                        >

                            <div
                                className="
                                    bg-blue-600
                                    h-2
                                    rounded-full
                                "
                                style={{
                                    width:
                                        `${((currentCard + 1) /
                                        flashcards.length) * 100}%`
                                }}
                            />

                        </div>


                    </div>





                    {/* Question */}

                    <h1
                        className="
                            text-2xl
                            font-bold
                            text-gray-800
                            mb-5
                        "
                    >
                        {card.question}
                    </h1>



                    <div className="flex gap-2 mb-6">


                        <span
                            className="
                                px-3
                                py-1
                                bg-gray-100
                                rounded-full
                                text-sm
                            "
                        >
                            {card.difficulty_level}
                        </span>



                        <span
                            className="
                                px-3
                                py-1
                                bg-blue-100
                                text-blue-700
                                rounded-full
                                text-sm
                            "
                        >
                            {card.format}
                        </span>


                    </div>





                    {/* Multiple Choice */}

                    {
                        card.format === "multiple-choice" && (

                            <div className="space-y-3">

                                {
                                    card.choices.map(choice => (

                                        <label
                                            key={choice}
                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                border
                                                rounded-lg
                                                px-4
                                                py-3
                                                cursor-pointer
                                                hover:bg-gray-50
                                            "
                                        >

                                            <input
                                                disabled={submitting}
                                                type="radio"
                                                name={`answer-${currentCard}`}
                                                checked={
                                                    currentAnswer[0] === choice
                                                }
                                                onChange={() =>
                                                    updateAnswer([choice])
                                                }
                                            />


                                            {choice}


                                        </label>

                                    ))
                                }

                            </div>

                        )
                    }





                    {/* True False */}

                    {
                        card.format === "true/false" && (

                            <div className="space-y-3">


                                {
                                    ["True", "False"].map(value => (

                                        <label
                                            key={value}
                                            className="
                                                flex
                                                items-center
                                                gap-3
                                                border
                                                rounded-lg
                                                px-4
                                                py-3
                                                cursor-pointer
                                                hover:bg-gray-50
                                            "
                                        >

                                            <input
                                                disabled={submitting}
                                                type="radio"
                                                name={`answer-${currentCard}`}
                                                checked={
                                                    currentAnswer[0] === value
                                                }
                                                onChange={() =>
                                                    updateAnswer([value])
                                                }
                                            />

                                            {value}

                                        </label>

                                    ))

                                }


                            </div>

                        )
                    }





                    {/* Identification */}

                    {
                        card.format === "identification" && (

                            <input
                                disabled={submitting}
                                type="text"
                                value={currentAnswer[0] ?? ""}
                                onChange={(e) =>
                                    updateAnswer([e.target.value])
                                }
                                placeholder="Your answer..."
                                className="
                                    w-full
                                    border
                                    rounded-lg
                                    px-4
                                    py-3
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "
                            />

                        )
                    }





                    {/* Enumeration */}

                    {
                        card.format === "enumeration" && (

                            <textarea
                                disabled={submitting}
                                rows={5}
                                placeholder="Enter one answer per line..."
                                value={currentAnswer.join("\n")}
                                onChange={(e) =>
                                    updateAnswer(
                                        e.target.value
                                            .split("\n")
                                            .map(answer => answer.trim())
                                            .filter(Boolean)
                                    )
                                }
                                className="
                                    w-full
                                    border
                                    rounded-lg
                                    px-4
                                    py-3
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-blue-500
                                "
                            />

                        )
                    }




                    {/* Navigation */}

                    <div
                        className="
                            flex
                            justify-between
                            mt-8
                        "
                    >


                        <button
                            disabled={
                                currentCard === 0 ||
                                submitting
                            }
                            onClick={() =>
                                setCurrentCard(prev => prev - 1)
                            }
                            className="
                                px-5
                                py-2
                                bg-gray-200
                                rounded-lg
                                hover:bg-gray-300
                                disabled:opacity-50
                            "
                        >
                            Previous
                        </button>




                        {
                            currentCard === flashcards.length - 1 ? (

                                <button
                                    disabled={submitting}
                                    onClick={handleSubmitQuiz}
                                    className="
                                        px-5
                                        py-2
                                        bg-green-600
                                        text-white
                                        rounded-lg
                                        hover:bg-green-700
                                        disabled:opacity-50
                                    "
                                >
                                    {
                                        submitting
                                            ? "Submitting..."
                                            : "Submit Quiz"
                                    }

                                </button>


                            ) : (


                                <button
                                    disabled={submitting}
                                    onClick={() =>
                                        setCurrentCard(prev => prev + 1)
                                    }
                                    className="
                                        px-5
                                        py-2
                                        bg-blue-600
                                        text-white
                                        rounded-lg
                                        hover:bg-blue-700
                                        disabled:opacity-50
                                    "
                                >
                                    Next
                                </button>


                            )
                        }


                    </div>



                </div>


            </div>


        </div>

    );

}