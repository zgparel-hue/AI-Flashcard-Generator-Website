import { Link } from "react-router-dom";

import {
    Trash2,
    Play,
    Trophy,
    FileQuestion,
    Clock
} from "lucide-react";

import { deleteQuiz } from "../services/quiz";
import { useAuth } from "../context/AuthContext";

import type Quiz from "../types/Quiz";

import HighlightText from "./HighlightText";


interface QuizCardProps {

    quiz: Quiz;
    onDelete: () => void;
    search: string;

}



export default function QuizCard({
    quiz,
    onDelete,
    search
}: QuizCardProps) {


    const { token } = useAuth();



    async function handleDelete() {


        if(!token){
            return;
        }


        const confirmed = window.confirm(
            `Delete "${quiz.quiz_name}"?`
        );


        if(!confirmed){
            return;
        }


        try {


            await deleteQuiz(
                token,
                quiz.id
            );


            onDelete();



        } catch(err){


            if(err instanceof Error){
                alert(err.message);
            }


        }


    }



    function difficultyStyle(){


        switch(quiz.difficulty_level){


            case "easy":

                return "bg-green-100 text-green-700";


            case "medium":

                return "bg-yellow-100 text-yellow-700";


            case "hard":

                return "bg-red-100 text-red-700";


            default:

                return "bg-slate-100 text-slate-700";

        }

    }



    return (

        <div
            className="
                rounded-2xl
                border
                border-slate-200
                bg-white
                p-6
                shadow-sm
                transition
                hover:-translate-y-1
                hover:shadow-md
            "
        >


            {/* Header */}


            <div
                className="
                    flex
                    items-start
                    justify-between
                    gap-4
                "
            >


                <div>


                    <h3
                        className="
                            text-xl
                            font-bold
                            text-slate-800
                        "
                    >

                        <HighlightText
                            search={search}
                            name={quiz.quiz_name}
                        />

                    </h3>


                    <div
                        className="
                            mt-3
                            flex
                            flex-wrap
                            gap-2
                        "
                    >


                        {/* Difficulty */}


                        <span
                            className={`
                                rounded-full
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                ${difficultyStyle()}
                            `}
                        >

                            {quiz.difficulty_level}

                        </span>



                        {/* Status */}


                        <span
                            className="
                                flex
                                items-center
                                gap-1
                                rounded-full
                                bg-slate-100
                                px-3
                                py-1
                                text-xs
                                font-semibold
                                text-slate-600
                            "
                        >

                            {
                                quiz.finished
                                    ?
                                    "Finished"
                                    :
                                    "In Progress"
                            }

                        </span>


                    </div>


                </div>


            </div>




            {/* Details */}


            <div
                className="
                    mt-6
                    space-y-3
                    text-sm
                    text-slate-600
                "
            >


                <div className="flex items-center gap-2">

                    <FileQuestion size={18}/>

                    <span>

                        {quiz.no_items} Questions

                    </span>

                </div>



                <div>

                    <strong>
                        Types:
                    </strong>


                    <div
                        className="
                            mt-2
                            flex
                            flex-wrap
                            gap-2
                        "
                    >

                        {
                            quiz.format.map(type => (

                                <span
                                    key={type}
                                    className="
                                        rounded-lg
                                        bg-indigo-50
                                        px-3
                                        py-1
                                        text-xs
                                        font-medium
                                        text-indigo-600
                                    "
                                >

                                    {type}

                                </span>

                            ))
                        }

                    </div>

                </div>




                {
                    quiz.finished && (

                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                rounded-xl
                                bg-green-50
                                p-3
                                font-semibold
                                text-green-700
                            "
                        >

                            <Trophy size={18}/>


                            Score:

                            {" "}

                            {quiz.score}/{quiz.no_items}


                        </div>

                    )
                }



                {
                    !quiz.finished && (

                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                text-slate-400
                            "
                        >

                            <Clock size={18}/>

                            Not completed yet

                        </div>

                    )
                }


            </div>




            {/* Actions */}


            <div
                className="
                    mt-6
                    flex
                    flex-wrap
                    gap-3
                    border-t
                    pt-5
                "
            >



                <Link
                    to={`/quiz/${quiz.id}`}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-indigo-600
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-indigo-700
                    "
                >

                    <Play size={16}/>

                    View Quiz

                </Link>





                {
                    quiz.finished && (

                        <Link
                            to={`/results/${quiz.id}`}
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-xl
                                border
                                border-slate-300
                                px-4
                                py-2
                                text-sm
                                font-semibold
                                text-slate-600
                                transition
                                hover:bg-slate-100
                            "
                        >

                            <Trophy size={16}/>

                            Results

                        </Link>

                    )
                }






                <button
                    onClick={handleDelete}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-red-200
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-red-600
                        transition
                        hover:bg-red-50
                    "
                >

                    <Trash2 size={16}/>

                    Delete

                </button>


            </div>



        </div>

    );

}