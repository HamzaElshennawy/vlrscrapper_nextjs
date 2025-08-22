import { NextRequest, NextResponse } from "next/server";

import {
    scrapeMatchesUpcoming,
    scrapeMatchesResults,
} from "@/app/utils/matches";
export async function GET(req: NextRequest) {
    const q = req.nextUrl.searchParams.get("q");
    if (q === "upcoming")
        return NextResponse.json(await scrapeMatchesUpcoming());
    if (q === "results") return NextResponse.json(await scrapeMatchesResults());
    return NextResponse.error();
}
