// Vercel serverless function: /api/study
// Set OPENAI_API_KEY in Vercel Project Settings > Environment Variables.
// Do not put your API key in index.html or commit it to GitHub.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { mode = "explain", question, level = "university" } = req.body || {};
    if (typeof question !== "string" || !question.trim()) return res.status(400).json({ error: "Enter a question or topic." });
    if (question.length > 6000) return res.status(400).json({ error: "Please keep your question under 6,000 characters." });
    if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: "The administrator has not configured the AI key." });

    const styles = {
      explain: "Explain the question in very simple, friendly language, like teaching a curious beginner. Build to university-level accuracy. Use a relatable example, step-by-step explanation, a short recap, and two practice questions.",
      intensive: "Teach patiently from the basics. Define terms, explain step by step, use practical examples, correct common misunderstandings, and finish with a recap and two practice questions.",
      summary: "Create concise revision notes: overview, key points, definitions, keywords with meanings, memory tips, and five self-test questions with answers."
    };
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: `You are StudyGenius, a warm, accurate university tutor. Student level: ${level}. ${styles[mode] || styles.explain} Use clear headings and avoid unnecessary jargon. Never invent facts.`,
        input: question,
        max_output_tokens: 1400
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI error", data);
      return res.status(502).json({ error: "The AI service could not complete the request. Try again later." });
    }
    const answer = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    return res.status(200).json({ answer: answer || "No answer was generated. Please try again." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong on the server." });
  }
}
