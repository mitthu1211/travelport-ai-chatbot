import chromadb
from chromadb.config import Settings
import os
from typing import List, Dict, Any
from app.chatbot.llm import get_embeddings
from app.db.models import Server
from app.db.database import SessionLocal

class VectorDBClient:
    def __init__(self):
        persist_directory = os.getenv("CHROMA_DB_PATH", "./chroma_db")
        # Initialize ChromaDB client
        self.client = chromadb.PersistentClient(path=persist_directory)
        
        # We will manually handle embeddings with LangChain's AzureOpenAIEmbeddings
        # before passing to ChromaDB, or use a custom embedding function.
        self.collection_name = "servers_inventory"
        self.collection = self.client.get_or_create_collection(
            name=self.collection_name,
            metadata={"hnsw:space": "cosine"}
        )
        self.embeddings = get_embeddings()

    def sync_from_postgres(self):
        """
        Reads all servers from PostgreSQL and updates the vector database.
        In a production scenario, this should be done incrementally.
        """
        db = SessionLocal()
        try:
            servers = db.query(Server).all()
            if not servers:
                return
            
            documents = []
            metadatas = []
            ids = []
            
            for server in servers:
                # Create a rich text representation for semantic search
                app_name = server.application.name if server.application else "Unknown"
                env_name = server.environment.name if server.environment else "Unknown"
                owner_name = server.owner.name if server.owner else "Unknown"
                
                doc = f"Server {server.hostname} has IP {server.ip_address}. It runs {server.os}. " \
                      f"It belongs to the {app_name} application in the {env_name} environment. " \
                      f"The owner is {owner_name}. It is located in {server.location}."
                
                documents.append(doc)
                metadatas.append({
                    "hostname": server.hostname,
                    "ip_address": str(server.ip_address),
                    "environment": env_name,
                    "application": app_name,
                    "owner": owner_name
                })
                ids.append(str(server.id))
            
            # Generate embeddings
            print("Generating embeddings for vector database...")
            vectors = self.embeddings.embed_documents(documents)
            
            # Upsert into ChromaDB
            self.collection.upsert(
                documents=documents,
                embeddings=vectors,
                metadatas=metadatas,
                ids=ids
            )
            print(f"Vector Database synchronized. {len(documents)} records updated.")
            
        finally:
            db.close()

    def search(self, query: str, top_k: int = 5) -> List[Dict[str, Any]]:
        """
        Performs a semantic search against the server inventory.
        """
        query_embedding = self.embeddings.embed_query(query)
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=top_k
        )
        
        formatted_results = []
        if results['documents'] and len(results['documents']) > 0:
            for i in range(len(results['documents'][0])):
                formatted_results.append({
                    "document": results['documents'][0][i],
                    "metadata": results['metadatas'][0][i],
                    "distance": results['distances'][0][i] if 'distances' in results and results['distances'] else 0.0
                })
        
        return formatted_results
