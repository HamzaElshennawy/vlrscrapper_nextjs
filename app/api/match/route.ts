import { NextRequest, NextResponse } from "next/server";

import { scrapeVLRMatch } from "@/app/utils/match";

export async function POST(req: NextRequest) {
    const { id } = await req.json();

    if (!id) return NextResponse.error();

    const match = await scrapeVLRMatch(id);

    return NextResponse.json({ match });
}
