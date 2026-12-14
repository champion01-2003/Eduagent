from pathlib import Path
from functools import lru_cache
from typing import Any
from app.config import settings

class RAGError(RuntimeError):
    pass

class Retriever:
    def __init__(self):
        self._client = None
        self._model = None
        self._collection_ready = False

    def _ensure_client(self):
        if self._client is None:
            try:
                from qdrant_client import QdrantClient
                path = Path(settings.qdrant_path)
                path.mkdir(parents=True, exist_ok=True)
                self._client = QdrantClient(path=str(path))
            except Exception as exc:
                raise RAGError(f"Could not initialize Qdrant: {exc}") from exc

    def _ensure_model(self):
        if self._model is None:
            try:
                from sentence_transformers import SentenceTransformer
                self._model = SentenceTransformer(settings.embedding_model)
            except Exception as exc:
                raise RAGError(
                    f"Could not load embedding model {settings.embedding_model}: {exc}"
                ) from exc
    def _ensure_collection(self):
        if not self._collection_ready:
            try:
                from qdrant_client.models import Distance, VectorParams
                names = [c.name for c in self._client.get_collections().collections]
                if settings.qdrant_collection not in names:
                    self._client.create_collection(
                        collection_name=settings.qdrant_collection,
                        vectors_config=VectorParams(
                            size=self._model.get_sentence_embedding_dimension(),
                            distance=Distance.COSINE,
                        ),
                    )
                self._collection_ready = True
            except Exception as exc:
                raise RAGError(f"Could not prepare Qdrant collection: {exc}") from exc

    def _ensure_dependencies(self):
        self._ensure_client()
        self._ensure_model()
        self._ensure_collection()

    def ingest_chunks(self, chunks: list[dict[str, Any]]) -> int:
        self._ensure_dependencies()
        from qdrant_client.models import PointStruct
        from uuid import uuid4
        texts = [item["text"] for item in chunks if item.get("text", "").strip()]
        if not texts:
            return 0
        embeddings = self._model.encode(texts, normalize_embeddings=True).tolist()
        points = []
        for item, vector in zip([x for x in chunks if x.get("text", "").strip()], embeddings):
            points.append(PointStruct(
                id=str(uuid4()),
                vector=vector,
                payload={
                    "text": item["text"],
                    "source": item.get("source", "unknown"),
                    "chunk": item.get("chunk", 0),
                },
            ))
        self._client.upsert(collection_name=settings.qdrant_collection, points=points)
        return len(points)

    def search(self, query: str, top_k: int | None = None) -> list[dict[str, Any]]:
        self._ensure_dependencies()
        vector = self._model.encode(query, normalize_embeddings=True).tolist()
        result = self._client.query_points(
            collection_name=settings.qdrant_collection,
            query=vector,
            limit=top_k or settings.retrieval_top_k,
            with_payload=True,
        )
        return [
            {
                "text": hit.payload.get("text", ""),
                "source": hit.payload.get("source", "unknown"),
                "score": float(hit.score),
            }
            for hit in result.points
        ]

    def status(self) -> dict:
        try:
            self._ensure_client()
            names = [c.name for c in self._client.get_collections().collections]
            if settings.qdrant_collection not in names:
                return {
                    "ready": False,
                    "collection": settings.qdrant_collection,
                    "points_count": 0,
                    "embedding_model_loaded": self._model is not None,
                }
            info = self._client.get_collection(settings.qdrant_collection)
            return {"ready": True, "collection": settings.qdrant_collection,
                    "points_count": info.points_count,
                    "embedding_model_loaded": self._model is not None}
        except Exception as exc:
            return {"ready": False, "collection": settings.qdrant_collection, "error": str(exc)}

retriever = Retriever()
