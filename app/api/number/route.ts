import { readFile } from "fs/promises";
import { NextResponse } from "next/server";

export async function GET() {
    const data = await readFile("number.txt", "utf-8");
    return NextResponse.json({ number: Number(data) });
}