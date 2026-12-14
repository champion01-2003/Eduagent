from types import SimpleNamespace

from app.rag.retriever import Retriever


class FakeEmbeddingModel:
    def encode(self, text, normalize_embeddings):
        assert text == "queue order"
        assert normalize_embeddings is True
        return SimpleNamespace(tolist=lambda: [0.1, 0.2])


class FakeQdrantClient:
    def query_points(self, **kwargs):
        self.request = kwargs
        return SimpleNamespace(points=[
            SimpleNamespace(
                payload={"text": "Queues use FIFO order.", "source": "notes.md"},
                score=0.91,
            )
        ])


def test_search_uses_supported_qdrant_query_points_api():
    retriever = Retriever()
    retriever._client = FakeQdrantClient()
    retriever._model = FakeEmbeddingModel()
    retriever._collection_ready = True

    matches = retriever.search("queue order", top_k=2)

    assert matches == [
        {"text": "Queues use FIFO order.", "source": "notes.md", "score": 0.91}
    ]
    assert retriever._client.request["limit"] == 2
    assert retriever._client.request["query"] == [0.1, 0.2]
