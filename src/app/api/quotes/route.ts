import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { Quote } from "@/types";

const filePath = path.join(process.cwd(), "src", "data", "quotes.json");

export async function GET() {
  const quotes: Quote[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  return NextResponse.json(quotes);
}

export async function POST(req: Request) {
  const { text, author } = await req.json();
  if (!text || !author) {
    return NextResponse.json({ error: "Text and author are required" }, { status: 400 });
  }

  const quotes: Quote[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const newQuote: Quote = { id: Date.now(), text, author };
  quotes.push(newQuote);

  fs.writeFileSync(filePath, JSON.stringify(quotes, null, 2));
  return NextResponse.json(newQuote, { status: 201 });
}
