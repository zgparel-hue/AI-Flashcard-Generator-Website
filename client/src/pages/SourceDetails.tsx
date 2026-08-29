
import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import {
    getSource,
    getSourceText,
    getSourceUrl,
    deleteSource
} from "../services/source";

import {
    getSourceQuizzes
} from "../services/quiz";

import type Source from "../types/Source";
import type Quiz from "../types/Quiz";

import QuizCard from "../components/QuizCard";

import {
    FileText,
    Globe,
    File,
    Trash2,
    Sparkles,
    ArrowLeft,
    Search
} from "lucide-react";


function SourceDetails() {

    const { sourceId } = useParams();
    const { token } = useAuth();
    const navigate = useNavigate();


    const [source, setSource] = useState<Source | null>(null);
    const [content, setContent] = useState("");
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);

    const [searchQuiz, setSearchQuiz] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");



    async function handleDelete() {

        if (!token || !source) {
            return;
        }


        const confirmed = window.confirm(
            "Delete this source?"
        );


        if (!confirmed) {
            return;
        }


        try {

            await deleteSource(
                token,
                source.id
            );

            navigate("/sources");


        } catch(err) {

            if(err instanceof Error){
                alert(err.message);
            }

        }

    }



    async function fetchSource() {

        if (!token) {
            setError("Not authenticated.");
            setLoading(false);
            return;
        }


        if (!sourceId) {
            setError("Invalid source.");
            setLoading(false);
            return;
        }


        try {

            setError("");


            const sourceData = await getSource(
                token,
                Number(sourceId)
            );


            setSource(sourceData);



            switch(sourceData.source_type){

                case "text":

                    const textData = await getSourceText(
                        token,
                        Number(sourceId)
                    );

                    setContent(
                        textData.source_text
                    );

                    break;



                case "url":

                    const urlData = await getSourceUrl(
                        token,
                        Number(sourceId)
                    );

                    setContent(
                        urlData.url
                    );

                    break;



                case "file":

                    setContent("");

                    break;

            }


        } catch(err){

            if(err instanceof Error){
                setError(err.message);
            }

        } finally {

            setLoading(false);

        }

    }



    async function displaySourceQuizzes(){

        if(!token || !sourceId){
            return;
        }


        try {

            const quizData = await getSourceQuizzes(
                token,
                Number(sourceId)
            );

            setQuizzes(quizData);


        } catch(err){

            console.error(err);

        }

    }



    useEffect(()=>{

        fetchSource();
        displaySourceQuizzes();

    },[token, sourceId]);




    if(loading){

        return (

            <div className="p-10 text-center text-slate-500">
                Loading source...
            </div>

        );

    }



    if(error){

        return (

            <div className="
                m-10
                rounded-xl
                bg-red-50
                p-5
                text-red-600
            ">
                {error}
            </div>

        );

    }



    if(!source){

        return (

            <div className="p-10">
                Source not found.
            </div>

        );

    }



    const filteredQuizzes = quizzes.filter(quiz =>
        quiz.quiz_name
            .toLowerCase()
            .includes(searchQuiz.toLowerCase())
    );



    function SourceIcon({
        type
    }: {
        type: Source["source_type"]
    }) {

        if(type === "text")
            return <FileText size={28}/>;

        if(type === "url")
            return <Globe size={28}/>;

        return <File size={28}/>;

    }




    return (

        <div className="
            mx-auto
            max-w-5xl
            space-y-8
            p-6
        ">


            {/* Back */}

            <Link
                to="/sources"
                className="
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-semibold
                    text-slate-600
                    hover:text-indigo-600
                "
            >

                <ArrowLeft size={18}/>
                Back to Sources

            </Link>




            {/* Header Card */}

            <div
                className="
                    rounded-2xl
                    bg-white
                    p-8
                    shadow-sm
                "
            >

                <div className="
                    flex
                    flex-col
                    gap-6
                    md:flex-row
                    md:items-center
                    md:justify-between
                ">


                    <div className="flex gap-4">


                        <div
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-xl
                                bg-indigo-100
                                text-indigo-600
                            "
                        >

                            <SourceIcon
                                type={source.source_type}
                            />

                        </div>



                        <div>

                            <h1
                                className="
                                    text-3xl
                                    font-bold
                                    text-slate-800
                                "
                            >

                                {source.source_name}

                            </h1>


                            <p className="mt-2 text-slate-500">

                                {source.source_type.toUpperCase()}
                                {" • "}
                                Uploaded{" "}
                                {
                                    new Date(
                                        source.uploaded_at
                                    )
                                    .toLocaleDateString()
                                }

                            </p>


                        </div>


                    </div>



                    <Link
                        to={`/sources/${source.id}/generate`}
                        className="
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-indigo-600
                            px-5
                            py-3
                            font-semibold
                            text-white
                            transition
                            hover:bg-indigo-700
                        "
                    >

                        <Sparkles size={18}/>
                        Generate Quiz

                    </Link>


                </div>


            </div>





            {/* Content */}

            <div
                className="
                    rounded-2xl
                    bg-white
                    p-8
                    shadow-sm
                "
            >

                <h2
                    className="
                        mb-5
                        text-xl
                        font-bold
                        text-slate-800
                    "
                >

                    Source Content

                </h2>



                {
                    source.source_type === "text" && (

                        <div
                            className="
                                max-h-[500px]
                                overflow-y-auto
                                whitespace-pre-wrap
                                rounded-xl
                                bg-slate-50
                                p-6
                                leading-relaxed
                                text-slate-700
                            "
                        >

                            {content}

                        </div>

                    )
                }



                {
                    source.source_type === "url" && (

                        <a
                            href={content}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                block
                                rounded-xl
                                bg-slate-50
                                p-5
                                text-indigo-600
                                hover:underline
                            "
                        >

                            {content}

                        </a>

                    )
                }



                {
                    source.source_type === "file" && (

                        <div
                            className="
                                rounded-xl
                                bg-slate-50
                                p-6
                                text-slate-500
                            "
                        >

                            File preview coming soon.

                        </div>

                    )
                }


            </div>





            {/* Actions */}

            <div className="flex justify-end">


                <button
                    onClick={handleDelete}
                    className="
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        border
                        border-red-200
                        px-5
                        py-3
                        font-semibold
                        text-red-600
                        transition
                        hover:bg-red-50
                    "
                >

                    <Trash2 size={18}/>
                    Delete Source

                </button>


            </div>






            {/* Quizzes */}

            <div
                className="
                    rounded-2xl
                    bg-white
                    p-8
                    shadow-sm
                "
            >

                <h2
                    className="
                        mb-5
                        text-xl
                        font-bold
                        text-slate-800
                    "
                >

                    Generated Quizzes

                </h2>



                <div className="
                    relative
                    mb-6
                ">

                    <Search
                        size={18}
                        className="
                            absolute
                            left-3
                            top-3.5
                            text-slate-400
                        "
                    />


                    <input
                        type="text"
                        placeholder="Search quizzes..."
                        value={searchQuiz}
                        onChange={(e)=>
                            setSearchQuiz(e.target.value)
                        }
                        className="
                            w-full
                            rounded-xl
                            border
                            border-slate-300
                            py-3
                            pl-10
                            pr-4
                            outline-none
                            focus:border-indigo-500
                            focus:ring-2
                            focus:ring-indigo-200
                        "
                    />

                </div>




                {
                    filteredQuizzes.length === 0 ? (

                        <div
                            className="
                                rounded-xl
                                border
                                border-dashed
                                p-8
                                text-center
                                text-slate-500
                            "
                        >

                            No quizzes yet.

                        </div>


                    ) : (


                        <div className="space-y-4">

                            {
                                filteredQuizzes.map(quiz => (

                                    <QuizCard
                                        key={quiz.id}
                                        quiz={quiz}
                                        onDelete={displaySourceQuizzes}
                                        search={searchQuiz}
                                    />

                                ))
                            }

                        </div>

                    )
                }



            </div>


        </div>

    );

}


export default SourceDetails;