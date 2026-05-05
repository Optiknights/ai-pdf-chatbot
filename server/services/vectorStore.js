import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
import { OllamaEmbeddings } from "@langchain/ollama";

let vectorStore = null;

export async function saveToVectorStore(docs) {
  const embeddings = new OllamaEmbeddings({
    model: "llama3",
    baseUrl: "http://127.0.0.1:11434",
  });

  vectorStore = await MemoryVectorStore.fromDocuments(docs, embeddings);
}

export function getVectorStore() {
  return vectorStore;
}