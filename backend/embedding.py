import numpy as np
import os
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import pickle
import textwrap
    
model = SentenceTransformer("all-MiniLM-L6-v2")

def get_embedding():
    with open("profile.txt", "r", encoding="utf-8") as f:
        KNOWLEDGE_BASE = f.read()
    text_chunks= textwrap.wrap(KNOWLEDGE_BASE,width=200)
    embeddings = model.encode(text_chunks,show_progress_bar=True,convert_to_numpy=True)
    with open("embeddings.pkl","wb") as f:
        pickle.dump({"data":text_chunks,"embeddings":embeddings},f)


def retrieve_chunks(query, top_k=3):
    if not os.path.exists("embeddings.pkl"):
        get_embedding()
    with open("embeddings.pkl","rb") as c:
        kb=pickle.load(c)
    
    query_emb=model.encode([query],convert_to_numpy=True)
    if len(query_emb.shape) > 1:
        query_emb = query_emb.flatten()

    kb_embeddings = np.array(kb["embeddings"])
    if len(kb_embeddings.shape) > 2:
        kb_embeddings = kb_embeddings.squeeze()
    similarity=cosine_similarity([query_emb],kb["embeddings"])[0]
    top_indices=np.argsort(similarity)[::-1][:top_k]
    return [kb["data"][i] for i in top_indices]

