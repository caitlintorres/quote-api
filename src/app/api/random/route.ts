import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { Quote } from "@/types";

const filePath = path.join(process.cwd(), "src", "data", "quotes.json");

export async function GET() {
  const quotes: Quote[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
  return NextResponse.json(randomQuote);
}
