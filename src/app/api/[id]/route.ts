import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { Quote } from "@/types";

const filePath = path.join(process.cwd(), "src", "data", "quotes.json");

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  let quotes: Quote[] = JSON.parse(fs.readFileSync(filePath, "utf-8"));
  quotes = quotes.filter(q => q.id !== Number(params.id));

  fs.writeFileSync(filePath, JSON.stringify(quotes, null, 2));
  return NextResponse.json({ message: "Deleted" });
}
