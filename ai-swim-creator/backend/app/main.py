import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import settings
from app.database import init_db
from app.routers import analytics, auth, content, instagram, narrative, publishing, trainings

# Rate limiting: in-memory store (use Redis in production with multiple workers)
from app.middleware.rate_limit import RateLimitMiddleware


@asynccontextmanager
async def lifespan(app: FastAPI):
    await init_db()
    yield


is_production = os.getenv("ENV", "development") == "production"

app = FastAPI(
    title="AI Swim Creator Platform",
    description="AI-powered content creation platform for competitive swimmers",
    version="0.1.0",
    lifespan=lifespan,
    docs_url=None if is_production else "/docs",
    redoc_url=None if is_production else "/redoc",
    openapi_url=None if is_production else "/openapi.json",
)

# C1 FIX: Restrict CORS to configured origins
allowed_origins = settings.ALLOWED_ORIGINS.split(",") if settings.ALLOWED_ORIGINS else []
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)

# H1 FIX: Rate limiting middleware
app.add_middleware(RateLimitMiddleware)

app.include_router(auth.router)
app.include_router(trainings.router)
app.include_router(content.router)
app.include_router(narrative.router)
app.include_router(analytics.router)
app.include_router(publishing.router)
app.include_router(instagram.router)


@app.get("/", tags=["health"])
async def root():
    return {"status": "ok", "service": "AI Swim Creator Platform"}


@app.get("/health", tags=["health"])
async def health_check():
    return {"status": "healthy"}
