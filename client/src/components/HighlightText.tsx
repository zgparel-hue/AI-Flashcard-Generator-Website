interface HighlightTextProps {

    search: string;
    name: string;

    className?: string;

}

export default function HighlightText({

    search,
    name,

    className = ""

}: HighlightTextProps) {

    if (search.trim().length === 0) {

        return (

            <h3
                className={`
                    text-xl
                    font-semibold
                    text-slate-900
                    ${className}
                `}
            >

                {name}

            </h3>

        );

    }

    const normalizedName = name.toLowerCase();
    const normalizedSearch = search.trim().toLowerCase();

    const leftIndex =
        normalizedName.indexOf(normalizedSearch);

    if (leftIndex === -1) {

        return (

            <h3
                className={`
                    text-xl
                    font-semibold
                    text-slate-900
                    ${className}
                `}
            >

                {name}

            </h3>

        );

    }

    const rightIndex =
        leftIndex + search.length;

    const leftText =
        name.substring(0, leftIndex);

    const highlightedText =
        name.substring(leftIndex, rightIndex);

    const rightText =
        name.substring(rightIndex);

    return (

        <h3
            className={`
                text-xl
                font-semibold
                text-slate-900
                ${className}
            `}
        >

            {leftText}

            <span
                className="
                    rounded
                    bg-yellow-200
                    px-1
                    font-bold
                    text-slate-900
                "
            >

                {highlightedText}

            </span>

            {rightText}

        </h3>

    );

}