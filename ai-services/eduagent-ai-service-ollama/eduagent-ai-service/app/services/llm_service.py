import httpx
from app.config import settings

class LLMError(RuntimeError):
    pass

class OllamaService:
    def __init__(self):
        self.base_url = settings.ollama_base_url.rstrip("/")
        self.timeout = settings.ollama_timeout

    async def health(self) -> dict:
        try:
            async with httpx.AsyncClient(timeout=8.0) as client:
                response = await client.get(f"{self.base_url}/api/tags")
                response.raise_for_status()
                payload = response.json()
            models = [m.get("name", "") for m in payload.get("models", [])]
            def available(configured: str) -> bool:
                return any(
                    name == configured or
                    name.startswith(configured.split(":")[0] + ":")
                    for name in models
                )
            return {
                "connected": True,
                "base_url": self.base_url,
                "configured_model": settings.ollama_model,
                "configured_reasoning_model": settings.ollama_reasoning_model,
                "available_models": models,
                "model_available": available(settings.ollama_model),
                "reasoning_model_available": available(settings.ollama_reasoning_model),
            }
        except (httpx.HTTPError, ValueError) as exc:
            return {"connected": False, "base_url": self.base_url, "error": str(exc)}

    async def generate(self, prompt: str, system: str | None = None,
                       model: str | None = None, temperature: float | None = None,
                       response_format: str | None = None,
                       num_predict: int | None = None) -> str:
        chosen_model = model or settings.ollama_model
        body = {
            "model": chosen_model,
            "prompt": prompt,
            "stream": False,
            "keep_alive": settings.ollama_keep_alive,
            "options": {
                "temperature": settings.ollama_temperature if temperature is None else temperature,
                "num_predict": (
                    settings.ollama_num_predict
                    if num_predict is None
                    else num_predict
                ),
                "num_ctx": settings.ollama_num_ctx,
            },
        }
        if system:
            body["system"] = system
        if response_format:
            body["format"] = response_format
        try:
            async with httpx.AsyncClient(timeout=self.timeout) as client:
                response = await client.post(f"{self.base_url}/api/generate", json=body)
                response.raise_for_status()
                data = response.json()
            answer = (data.get("response") or "").strip()
            if not answer:
                raise LLMError("Ollama returned an empty response.")
            return answer
        except httpx.ConnectError as exc:
            raise LLMError(
                f"Cannot connect to Ollama at {self.base_url}. Start Ollama and check its URL."
            ) from exc
        except httpx.TimeoutException as exc:
            raise LLMError(
                f"Ollama timed out after {self.timeout} seconds. Try a smaller model or increase OLLAMA_TIMEOUT."
            ) from exc
        except httpx.HTTPStatusError as exc:
            detail = exc.response.text[:500]
            raise LLMError(f"Ollama returned HTTP {exc.response.status_code}: {detail}") from exc
        except (httpx.HTTPError, ValueError) as exc:
            raise LLMError(f"Ollama request failed: {exc}") from exc

ollama_service = OllamaService()
