# StudyGenius — Vercel starter

## Included
- `index.html`: playful responsive website, light/dark mode, registration form, drawer, study tools, demo quizzes.
- `api/study.js`: Vercel serverless endpoint that calls OpenAI without exposing the API key.

## Deploy
1. Extract this ZIP.
2. Upload `index.html` and the `api` folder to a GitHub repository.
3. In Vercel choose Add New → Project and import that repository.
4. Deploy.
5. In Vercel Project → Settings → Environment Variables, add `OPENAI_API_KEY` with your secret OpenAI API key as its value.
6. Redeploy after adding the variable.
7. Test the question search, Summary, and Intensive Learning.

## Formspree
1. Create a form at https://formspree.io/
2. Copy its endpoint, e.g. `https://formspree.io/f/abcdefgh`.
3. Replace `https://formspree.io/f/YOUR_FORM_ID` in `index.html`.
4. Commit and redeploy.

## Important
Registration is a prototype, not secure authentication. Use proper authentication and a database before real student use. The objective quiz and leaderboard are sample/demo content; a live leaderboard requires a database and server-side score validation. Add privacy information, data retention rules, consent and rate limits before collecting real student records or opening the AI endpoint to the public. Never display admission numbers or full names on public leaderboards.
