import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    return NextResponse.json({
        message:
            "Use /api/matche or /api/matches/results or /api/matches/upcoming",
    });
}
