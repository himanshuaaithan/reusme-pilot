import { ChatCohere } from "@langchain/cohere"
import { HumanMessage, SystemMessage } from "@langchain/core/messages";

const llm = new ChatCohere({
    model: "command-a-03-2025",
    temperature: 0,
    maxRetries: 2,
    apiKey: process.env.COHERE_API_KEY
});

export async function aiMsg(prompt: string) {
    const systemMsg = new SystemMessage(`you are resume builder assitant for this role i'll give command check them and the response according of them ok 
        1.if user sand you role and ask for summery give them a summery for resume`)

    const humanMsg = new HumanMessage(prompt)

    const result = await llm.invoke([
        systemMsg,
        humanMsg
    ])


    return result.content
}