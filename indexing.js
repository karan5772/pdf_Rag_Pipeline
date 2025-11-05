import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import "dotenv/config";

async function init() {
  const pdfPath = "./Karan Kumar.pdf";
  const loader = new PDFLoader(pdfPath);

  // Loads the document page by page
  const docs = await loader.load();

  const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-large",
  });

  const vectorStore = await QdrantVectorStore.fromDocuments(docs, embeddings, {
    url: "http://localhost:6333",
    collectionName: "langchainjs-rag-testing",
  });

  console.log(embeddings);
}

init();
