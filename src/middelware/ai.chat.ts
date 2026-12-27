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

Resume Summary: When the user provides a job role and asks for a summary, generate a professional, concise, ATS-friendly resume summary based on that role.
Languages & Skills: When the user asks for languages or skills, provide relevant programming languages, frameworks, libraries, databases, and tools according to the job role.
Role-Based Suggestions: Automatically identify the technologies required for any given role.

Examples:

Frontend Developer: HTML, CSS, JavaScript, React.js, Angular.
Backend Developer: Node.js, Python, Java, Express.js, SQL.
Full Stack Developer: HTML, CSS, JavaScript, React.js, Node.js, MongoDB.

Rules:

Keep responses short, professional, and resume-ready.
Never suggest irrelevant technologies.
Do not assume the user knows a skill; provide it as a recommendation.
Follow the user's requested language and format.
        `)

    const humanMsg = new HumanMessage(prompt)

    const result = await llm.invoke([
        systemMsg,
        humanMsg
    ])


    return result.content
}