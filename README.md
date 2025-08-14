# Quotes API with Next.js (TypeScript, App Router)

A simple full-stack project using Next.js App Router with TypeScript.  
Includes a backend API for serving quotes and a frontend interface for displaying them.

## Features
- Fetch all quotes (GET /api/quotes)
- Fetch a random quote (GET /api/random)
- Add a new quote (POST /api/quotes)
- Delete a quote by ID (DELETE /api/[id])
- Fully typed with TypeScript
- Uses file-based storage (quotes.json) for simplicity

## Project Structure
src/  
&nbsp;&nbsp;app/  
&nbsp;&nbsp;&nbsp;&nbsp;page.tsx → Home page UI  
&nbsp;&nbsp;&nbsp;&nbsp;layout.tsx → Root layout  
&nbsp;&nbsp;&nbsp;&nbsp;api/  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;quotes/route.ts → GET and POST routes  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;random/route.ts → Random quote route  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[id]/route.ts → DELETE route  
&nbsp;&nbsp;data/  
&nbsp;&nbsp;&nbsp;&nbsp;quotes.json → Sample quotes  
&nbsp;&nbsp;types/  
&nbsp;&nbsp;&nbsp;&nbsp;index.ts → Type definitions  

## API Endpoints

**GET /api/quotes**  
Returns a list of all quotes.

**GET /api/random**  
Returns one random quote.

**POST /api/quotes**  
Adds a new quote. Requires JSON body with "text" and "author".

**DELETE /api/[id]**  
Deletes the quote with the given ID.

## Running Locally

1. Clone the repository  
2. Install dependencies  
   npm install  
3. Start the development server  
   npm run dev  
4. Open http://localhost:3000 in your browser  

## Deployment
- Push your code to GitHub  
- Deploy directly to Vercel (works without extra configuration)  

## Example quotes.json
[
  { "id": 1, "text": "The only way to do great work is to love what you do.", "author": "Steve Jobs" },
  { "id": 2, "text": "Life is what happens when you're busy making other plans.", "author": "John Lennon" }
]
