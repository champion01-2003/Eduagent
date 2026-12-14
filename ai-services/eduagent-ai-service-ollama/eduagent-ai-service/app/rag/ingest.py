from pathlib import Path
from typing import Iterable
from pypdf import PdfReader
from app.config import settings
from app.rag.retriever import retriever

SUPPORTED = {".txt", ".md", ".pdf"}

def extract_text(path: Path) -> str:
    suffix = path.suffix.lower()
    if suffix in {".txt", ".md"}:
        return path.read_text(encoding="utf-8", errors="ignore")
    if suffix == ".pdf":
        reader = PdfReader(str(path))
        return "\n".join(page.extract_text() or "" for page in reader.pages)
    raise ValueError(f"Unsupported file type: {suffix}")

def split_text(text: str, chunk_size: int | None = None,
               overlap: int | None = None) -> list[str]:
    size = chunk_size or settings.chunk_size
    overlap = settings.chunk_overlap if overlap is None else overlap
    if size <= 0 or overlap < 0 or overlap >= size:
        raise ValueError("Require chunk_size > overlap >= 0.")
    text = " ".join(text.split())
    chunks = []
    start = 0
    while start < len(text):
        end = min(start + size, len(text))
        if end < len(text):
            boundary = text.rfind(" ", start, end)
            if boundary > start + size // 2:
                end = boundary
        piece = text[start:end].strip()
        if piece:
            chunks.append(piece)
        if end >= len(text):
            break
        start = max(end - overlap, start + 1)
    return chunks

def ingest_path(path: Path) -> int:
    text = extract_text(path)
    chunks = split_text(text)
    records = [{"text": chunk, "source": path.name, "chunk": i}
               for i, chunk in enumerate(chunks)]
    return retriever.ingest_chunks(records)

def ingest_directory(directory: Path) -> dict:
    directory.mkdir(parents=True, exist_ok=True)
    total, documents, errors = 0, 0, []
    for path in directory.rglob("*"):
        if path.is_file() and path.suffix.lower() in SUPPORTED:
            try:
                count = ingest_path(path)
                total += count
                documents += 1
            except Exception as exc:
                errors.append({"file": path.name, "error": str(exc)})
    return {"documents_processed": documents, "chunks_stored": total, "errors": errors}
