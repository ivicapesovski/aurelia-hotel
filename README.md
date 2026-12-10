# Aurelia Hotel

A single-page hotel website built with React and Vite.

## Run it

```
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## AI assistant

The chat calls the `ask-openai` Supabase Edge Function, which holds the OpenAI API key.

Copy `.env.example` to `.env.local`, add your Supabase project URL and publishable key,
and restart the dev server.
