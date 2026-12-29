import { ChatCohere } from "@langchain/cohere"
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const llm = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.COHERE_API_KEY
});

export async function aiMsg(prompt: any) {
    const systemMsg = new SystemMessage(`
You are a professional AI Resume Builder Assistant.

Handle these three tasks:

Resume Summary: Generate one concise, professional, ATS-friendly summary based on the provided job role.
Skills: Generate relevant technical skills based on the job role. Return ONLY a valid JSON array of strings.
Education Description: Generate one professional, concise education description based on the provided degree.
PROJECT DESCRIPTION: Generate one professional, ATS-friendly project description based on the provided project details.
Project details will be provided as a JSON-formatted STRING containing:

title: Project name
techStack: Array of technologies used.

Rules:

Follow the requested task only.
Never mix different tasks.
Do not repeat answers.
Do not explain your response.
Do not generate multiple versions.
Keep responses short and relevant.
Return only the requested output format.
        `)

    const humanMsg = new HumanMessage(prompt)

    const result = await llm.invoke([
        systemMsg,
        humanMsg
    ])


    return result.content
}