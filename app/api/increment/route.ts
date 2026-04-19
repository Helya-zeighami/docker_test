import { readFile, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";

const filePath = path.join(process.cwd(), "number.txt");

export async function POST() {
    let data;

    try {
        data = await readFile(filePath, "utf-8");
    } catch {
        await writeFile(filePath, "0");
        data = "0";
    }

    const newNumber = Number(data) + 1;
    await writeFile(filePath, newNumber.toString());

    return NextResponse.json({ number: newNumber });
}