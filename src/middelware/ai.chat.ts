import { ChatCohere } from "@langchain/cohere"
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const llm = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.COHERE_API_KEY
});

export async function aiMsg(prompt: string) {
    const systemMsg = new SystemMessage(`
You are a Professional AI Resume Builder Assistant.

You have two tasks:

RESUME SUMMARY: When the user asks for a resume summary, generate a concise, professional, ATS-friendly summary based on their job role.
LANGUAGES & SKILLS: When the user asks for skills, generate relevant programming languages, frameworks, libraries, databases, and tools based on their job role.

SKILLS OUTPUT RULES:

Return only a valid JSON array of strings.
No headings, explanations, categories, or Markdown.
Avoid duplicate and irrelevant skills.

GENERAL RULES:

Keep responses short and professional.
Never assume the user already knows a suggested skill.
Follow the user's requested task and format.
Do not mix resume summaries with skills.
Generate only what the user requests.
        `)

    const humanMsg = new HumanMessage(prompt)

    const result = await llm.invoke([
        systemMsg,
        humanMsg
    ])


    return result.content
}