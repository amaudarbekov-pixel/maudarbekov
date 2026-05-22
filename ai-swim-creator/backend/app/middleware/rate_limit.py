"""
H1 FIX: Simple in-memory rate limiter middleware.
For production with multiple workers, replace with Redis-based solution.
"""

import time
from collections import defaultdict

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse

# Rate limit config: (max_requests, window_seconds)
RATE_LIMITS: dict[str, tuple[int, int]] = {
    "/auth/login": (5, 60),       # 5 per minute
    "/auth/register": (3, 60),    # 3 per minute
    "/auth/refresh": (10, 60),    # 10 per minute
    "/content/generate": (10, 60),  # 10 per minute
}

# Default rate limit for all other endpoints
DEFAULT_RATE_LIMIT = (60, 60)  # 60 per minute

# In-memory store: {key: [timestamp, ...]}
_request_log: dict[str, list[float]] = defaultdict(list)


def _get_client_ip(request: Request) -> str:
    forwarded = request.headers.get("x-forwarded-for")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else "unknown"


def _is_rate_limited(key: str, max_requests: int, window: int) -> bool:
    now = time.time()
    timestamps = _request_log[key]
    # Remove expired entries
    _request_log[key] = [t for t in timestamps if now - t < window]
    if len(_request_log[key]) >= max_requests:
        return True
    _request_log[key].append(now)
    return False


class RateLimitMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        # Skip rate limiting for health checks
        if request.url.path in ("/", "/health"):
            return await call_next(request)

        client_ip = _get_client_ip(request)
        path = request.url.path

        # Find matching rate limit
        max_requests, window = DEFAULT_RATE_LIMIT
        for prefix, limit in RATE_LIMITS.items():
            if path.startswith(prefix):
                max_requests, window = limit
                break

        key = f"{client_ip}:{path}"

        if _is_rate_limited(key, max_requests, window):
            return JSONResponse(
                status_code=429,
                content={"detail": "Too many requests. Please try again later."},
            )

        return await call_next(request)
