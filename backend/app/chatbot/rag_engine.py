from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_core.runnables import RunnablePassthrough
from langchain.memory import ConversationBufferMemory
from langchain_core.messages import HumanMessage, AIMessage
from app.chatbot.llm import get_llm
from app.chatbot.vector_db import VectorDBClient
import json

class RAGEngine:
    def __init__(self):
        self.llm = get_llm()
        self.vector_db = VectorDBClient()
        self.system_prompt = """You are an Enterprise AI Infrastructure Assistant for Travelport.
Your job is to answer questions about the server inventory.
You will be provided with context from a semantic search of our infrastructure database.
Answer the user's question based ONLY on the provided context. If you don't know the answer based on the context, say "I don't have enough information to answer that."

Context:
{context}
"""
        self.prompt = ChatPromptTemplate.from_messages([
            ("system", self.system_prompt),
            MessagesPlaceholder(variable_name="chat_history"),
            ("human", "{question}")
        ])

    def format_docs(self, docs):
        formatted = []
        for doc in docs:
            formatted.append(f"Document: {doc['document']}\nMetadata: {json.dumps(doc['metadata'])}")
        return "\n\n".join(formatted)

    def chat(self, user_id: str, question: str, history: list = None) -> str:
        """
        Handles a chat interaction.
        In a real app, `history` would be fetched from Redis or a DB based on user_id.
        """
        if history is None:
            history = []
            
        # 1. Retrieve context
        search_results = self.vector_db.search(question, top_k=5)
        context = self.format_docs(search_results)
        
        # 2. Convert history to LangChain message objects
        lc_history = []
        for msg in history:
            if msg.get('role') == 'user':
                lc_history.append(HumanMessage(content=msg.get('content')))
            else:
                lc_history.append(AIMessage(content=msg.get('content')))

        # 3. Construct and invoke the chain
        chain = self.prompt | self.llm
        
        response = chain.invoke({
            "context": context,
            "chat_history": lc_history,
            "question": question
        })
        
        return response.content
