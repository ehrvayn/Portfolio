<h1>
  <img src="https://res.cloudinary.com/dlvcjwfjm/image/upload/v1796115887/ProfilePicSample.jpg" alt="InterviewSpark logo" height="48" align="absmiddle">
  Ehrvayn Rayven P. Olivera // Portfolio
</h1>

A personal portfolio website built with Next.js (App Router), React, and Tailwind CSS. Features a clean, responsive design with dark mode support and an AI-powered chatbot.

## Features
- Responsive design for mobile, tablet, and desktop
- Dark mode toggle
- AI chatbot powered by Groq (GPT OSS 120B) via a Next.js API route
- Project showcase

## Local Development

```bash
npm install
npm run dev
```

The chatbot API route reads `GROQ_API_KEY` from `.env`:

```bash
GROQ_API_KEY=your_groq_api_key
```

`POST /api/chat` is restricted to same-origin requests (plus any origins listed in the optional comma-separated `CHAT_ALLOWED_ORIGINS` env var). It also enforces per-IP rate limits (10 requests/minute and 60 requests/hour, in-memory per server instance), request body and message size limits, a 1000-character message cap, a 20-second timeout, and an 800-token output cap.

If you add or update SVG icons in `src/assets/icons/`, run `npm run generate:icons` to rebuild `src/assets/icons/icons.json` (also done automatically by `scripts/download-stack-icons.ps1`).

## Live: [VIEW WEBSITE](https://ehrvayn.vercel.app/)

![Portfolio setup screen](https://res.cloudinary.com/dlvcjwfjm/image/upload/v1792997591/PortfolioSample.png)

## License

This project is open source and available under the [MIT License](LICENSE).

