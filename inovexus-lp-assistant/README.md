# Inovexus LP Assistant

## What this is
A lightweight deployable prototype of an LP-facing Q&A assistant with:
- premium investor portal UI
- server-side retrieval over portfolio/fund docs
- secure server-side LLM calls
- source-grounded answers

## Deploy on Vercel
1. Upload this folder to a GitHub repo.
2. Import the repo into Vercel.
3. Add one environment variable:
   - `ANTHROPIC_API_KEY` or `OPENAI_API_KEY`
4. Deploy.

## Local dev
If you have Vercel CLI installed:
```bash
vercel dev
```
Then open the local URL.

## Notes
- The frontend is `index.html`.
- The backend endpoint is `api/chat.js`.
- Retrieval is keyword-based for the prototype.
- For production, you could replace retrieval with embeddings + a vector database.
