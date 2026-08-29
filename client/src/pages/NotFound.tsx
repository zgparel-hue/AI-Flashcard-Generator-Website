export default function NotFound() {

    return (

        <div
            className="
                min-h-screen
                bg-gray-100
                flex
                items-center
                justify-center
                p-6
            "
        >

            <div
                className="
                    bg-white
                    rounded-xl
                    shadow-md
                    p-10
                    text-center
                    max-w-md
                    w-full
                "
            >

                <h1
                    className="
                        text-6xl
                        font-bold
                        text-blue-600
                        mb-4
                    "
                >
                    404
                </h1>


                <h2
                    className="
                        text-2xl
                        font-semibold
                        text-gray-800
                        mb-3
                    "
                >
                    Page Not Found
                </h2>


                <p
                    className="
                        text-gray-500
                        mb-6
                    "
                >
                    The page you are looking for does not exist or may have been moved.
                </p>


                <a
                    href="/"
                    className="
                        inline-block
                        px-6
                        py-3
                        bg-blue-600
                        text-white
                        rounded-lg
                        font-semibold
                        hover:bg-blue-700
                        transition
                    "
                >
                    Go Home
                </a>


            </div>


        </div>

    );

}