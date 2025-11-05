import { OpenAIEmbeddings } from "@langchain/openai";
import { QdrantVectorStore } from "@langchain/qdrant";
import "dotenv/config";

import { OpenAI } from "openai";

const openai = new OpenAI();
async function chat() {
  const queary = "What is the most importent detail of the project of karan";

  const embeddings = new OpenAIEmbeddings({
    model: "text-embedding-3-large",
  });

  const vectorStore = await QdrantVectorStore.fromExistingCollection(
    embeddings,
    {
      url: "http://localhost:6333",
      collectionName: "langchainjs-rag-testing",
    }
  );

  const vectorReterever = vectorStore.asRetriever({
    k: 1,
  });

  const vectorSearch = await vectorReterever.invoke(queary);

  const SYSTEM_PROMPT = `
  You are an AI assiistent in the rag pipeline, your basic work is to analise the context thet is given to you.
  You have to give re resopnse as you are talking to the user itself, so don not mention any of it. 
  You should only answer as per the context nnothing more and if you do not find anything releated, the must return that you don't got anything.
  
  CONTEXT : ${JSON.stringify(vectorSearch)}`;

  const messagesDB = []; // messages store kerne ke lie
  messagesDB.push({ role: "system", content: SYSTEM_PROMPT });
  messagesDB.push({ role: "user", content: queary });

  const result = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: messagesDB,
  });

  console.log("The output is : ", result.choices[0].message.content);
}
chat();
