import { Ollama } from "@langchain/ollama";
import { getVectorStore } from "./vectorStore.js";

export async function askQuestion(question) {
  const vectorStore = getVectorStore();

  if (!vectorStore) {
    throw new Error("No PDF has been processed yet");
  }

  const retriever = vectorStore.asRetriever(3);
  const docs = await retriever.invoke(question);

  const context = docs.map((doc) => doc.pageContent).join("\n\n");

  const model = new Ollama({
    model: "llama3",
    temperature: 0,
    baseUrl: "http://127.0.0.1:11434",
  });

  const prompt = `
You are a helpful assistant.
Answer only from the context below.
If the answer is not in the context, say "I do not know".

Context:
${context}

Question:
${question}
`;

  const response = await model.invoke(prompt);
  return response;
}