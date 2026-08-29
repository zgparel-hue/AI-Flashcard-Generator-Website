import pool from "../db/pool.js";
import type { Source } from "../types/source.js";

import { getDocument } from "pdfjs-dist";
import mammoth from "mammoth";
import Tesseract from "tesseract.js";
import * as cheerio from "cheerio";

export async function fetchSource(
    sourceId: number,
    userId: number
): Promise<Source> {

    const result = await pool.query(
        `
        SELECT
            id,
            source_type,
            source_name,
            source_text,
            url,
            file_data,
            mime_type,
            uploaded_at
        FROM sources
        WHERE
            id = $1
            AND user_id = $2
        `,
        [sourceId, userId]
    );

    if (result.rows.length === 0) {
        throw new Error("Source not found.");
    }

    return result.rows[0];
}

export async function extractSourceText(
    source: Source
): Promise<string> {

    let sourceText: string;

    switch (source.source_type) {

        case "text":
            sourceText = source.source_text!;
            break;

        case "url":
            sourceText = await scrapeWebsite(source.url!);
            break;

        case "file":
            sourceText = await extractFileText(
                source.file_data!,
                source.mime_type!
            );
            break;

        default:
            throw new Error("Invalid source type.");
    }

    return cleanText(sourceText);
}

export async function scrapeWebsite(
    url: string
): Promise<string> {

    // Validate the URL first
    try {
        new URL(url);
    } catch {
        throw new Error("Invalid URL.");
    }

    const controller = new AbortController();

    const timeout = setTimeout(() => {
        controller.abort();
    }, 10000);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(
                `Website returned ${response.status}.`
            );
        }

        const html = await response.text();

        const $ = cheerio.load(html);

        // Remove things we don't want
        $("script").remove();
        $("style").remove();
        $("nav").remove();
        $("footer").remove();
        $("header").remove();
        $("aside").remove();
        $("noscript").remove();
        $("svg").remove();
        $("iframe").remove();

        // Get the visible text
        const article = $("article").first().text();
        const main = $("main").first().text();

        if (article.trim().length > 0) {
            return article;
        }

        if (main.trim().length > 0) {
            return main;
        }

        return $("body").text();

    } catch(err) {

        if (err instanceof Error) {
            throw err;
        }

        throw new Error("Unable to access website.");

    } finally {

        clearTimeout(timeout);
    }
}

export async function extractFileText(
    fileData: Buffer,
    mimeType: string
): Promise<string> {

    switch (mimeType) {

        case "application/pdf":
            return await extractPDF(fileData);

        case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            return await extractDOCX(fileData);

        case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
            // TODO: Implement PPTX extraction.
            
            throw new Error(
                "PowerPoint (.pptx) support is not implemented yet."
            );

        case "text/plain":
            return fileData.toString("utf8");

        case "image/png":
        case "image/jpeg":
            return await extractImage(fileData);

        default:
            throw new Error("Unsupported file type.");
    }
}

async function extractPDF(
    buffer: Buffer
): Promise<string> {

    const pdf = await getDocument({
        data: new Uint8Array(buffer)
    }).promise;

    let text = "";

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {

        const page = await pdf.getPage(pageNumber);

        const content = await page.getTextContent();

        text += content.items
            .map(item => {
                if ("str" in item) {
                    return item.str;
                }
                return "";
            })
            .join(" ");

        text += "\n";
    }

    return text;
}

async function extractDOCX(
    buffer: Buffer
): Promise<string> {

    const result = await mammoth.extractRawText({
        buffer
    });

    return result.value;
}

async function extractImage(
    buffer: Buffer
): Promise<string> {

    const {
        data: { text }
    } = await Tesseract.recognize(
        buffer,
        "eng"
    );

    return text;
}

function cleanText(text: string): string {

    return text
        .replace(/\u00A0/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}