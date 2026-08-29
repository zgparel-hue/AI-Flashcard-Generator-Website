import { Link } from "react-router-dom";
import {
    FileText,
    Globe,
    File,
    Eye,
    Calendar
} from "lucide-react";

import type Source from "../types/Source";

import HighlightText from "./HighlightText";
import Button from "./Button";

interface SourceCardProps {
    source: Source;
    search: string;
}

export default function SourceCard({
    source,
    search
}: SourceCardProps) {

    function getSourceIcon() {

        switch (source.source_type) {

            case "file":
                return <FileText size={22} />;

            case "url":
                return <Globe size={22} />;

            case "text":
                return <File size={22} />;

            default:
                return <File size={22} />;

        }

    }

    function getSourceBadgeColor() {

        switch (source.source_type) {

            case "file":
                return "bg-blue-100 text-blue-700";

            case "url":
                return "bg-emerald-100 text-emerald-700";

            case "text":
                return "bg-amber-100 text-amber-700";

            default:
                return "bg-slate-100 text-slate-700";

        }

    }

    return (

        <div
            className="
                rounded-2xl
                bg-white
                p-6
                shadow
                transition
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
            "
        >

            {/* Header */}

            <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">

                        {getSourceIcon()}

                    </div>

                    <div>

                        <HighlightText
                            search={search}
                            name={source.source_name}
                        />

                    </div>

                </div>

                <span
                    className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-semibold
                        capitalize
                        ${getSourceBadgeColor()}
                    `}
                >

                    {source.source_type}

                </span>

            </div>

            {/* Upload Date */}

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-500">

                <Calendar size={16} />

                Uploaded {" "}
                {new Date(source.uploaded_at).toLocaleDateString()}

            </div>

            {/* Button */}

            <div className="mt-8">

                <Link
                    to={`/sources/${source.id}/details`}
                >

                    <Button fullWidth>

                        <div className="flex items-center justify-center gap-2">

                            <Eye size={18} />

                            View Details

                        </div>

                    </Button>

                </Link>

            </div>

        </div>

    );

}