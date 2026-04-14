# ProductLens

ProductLens is a full-stack Next.js application that searches Reddit discussions for a product, analyzes the conversation with OpenAI, and stores the resulting recommendation in Supabase.

## Stack

- Next.js App Router
- Tailwind CSS
- Supabase
- OpenAI API
- Reddit OAuth API
- TypeScript

## Features

- Product search on `/`
- Loading workflow on `/loading`
- Results dashboard on `/results`
- Reddit review inspection on `/reviews`
- Saved analysis history on `/history`
- API routes for Reddit fetch, analysis, save, and history

## Environment Variables

Copy `.env.example` to `.env.local` and set the values:

```bash
cp .env.example .env.local
```

Required variables:

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
REDDIT_CLIENT_ID=
REDDIT_CLIENT_SECRET=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
```

## Supabase Setup

Run the SQL in `supabase/schema.sql` inside the Supabase SQL editor.

## Development

```bash
npm install
npm run dev
```

## API Routes

- `POST /api/reddit` fetches cleaned Reddit posts for a product
- `POST /api/analyze` returns structured AI insights from post content
- `POST /api/save` stores the analysis in Supabase
- `GET /api/history` returns saved analyses

## Notes

- The latest result and fetched Reddit posts are stored in browser session storage to power `/results` and `/reviews`.
- History is pulled from Supabase and persists across sessions.
- Use a Supabase service role key on the server for inserts and reads.
