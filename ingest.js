import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import process from "process";

import { ChromaClient } from "chromadb";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const filePath = path.resolve(process.cwd(), "impactbridge-rag-knowledge.json");

if (!fs.existsSync(filePath)) {
  throw new Error(`Knowledge file not found: ${filePath}`);
}

const jsonData = JSON.parse(fs.readFileSync(filePath, "utf-8"));

// Automatically find the first array in JSON
function findRecords(obj) {
  if (Array.isArray(obj)) return obj;
  if (typeof obj === "object" && obj !== null) {
    for (const key of Object.keys(obj)) {
      if (Array.isArray(obj[key])) return obj[key];
    }
  }
  return [];
}

const records = findRecords(jsonData);

if (!records.length) {
  throw new Error("No records found in JSON. Make sure your JSON contains at least one array.");
}

const documents = records.map((item, index) => {
  const content =
    item.content ||
    item.text ||
    item.description ||
    JSON.stringify(item);

  return new Document({
    pageContent: content,
    metadata: { source: "impactbridge", index }
  });
});

const splitter = new RecursiveCharacterTextSplitter({
  chunkSize: 800,
  chunkOverlap: 150
});

const splitDocs = await splitter.splitDocuments(documents);

if (!process.env.GOOGLE_API_KEY) {
  throw new Error("GOOGLE_API_KEY missing in .env.local");
}

const embeddings = new GoogleGenerativeAIEmbeddings({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "text-embedding-004"
});

// Make sure Chroma uses your embeddings
const chroma = new ChromaClient({
  path: `file://${path.resolve(process.cwd(), "chroma")}`
});

const collection = await chroma.getOrCreateCollection({
  name: "impactbridge-rag",
  embeddingFunction: embeddings.embedQuery.bind(embeddings)
});

for (let i = 0; i < splitDocs.length; i++) {
  const embedding = await embeddings.embedQuery(splitDocs[i].pageContent);

  await collection.add({
    ids: [`doc-${i}`],
    embeddings: [embedding],
    documents: [splitDocs[i].pageContent],
    metadatas: [splitDocs[i].metadata]
  });
}

console.log("Ingestion complete");
