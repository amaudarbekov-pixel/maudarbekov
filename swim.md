# TRD — Technical Requirements Document
# AI Swim Creator Platform

---

# 1. Technical Overview

## Project Type

AI-powered athlete creator platform.

Система автоматически:
- анализирует тренировки;
- обрабатывает видео;
- генерирует контент;
- создает reels;
- анализирует аудиторию;
- строит personal brand narrative;
- публикует контент.

---

# 2. System Architecture

# High-Level Architecture

```text
Client App
   ↓
Frontend (Next.js)
   ↓
API Gateway
   ↓
Microservices Layer
   ↓
AI Services Layer
   ↓
Media Processing Layer
   ↓
Database + Object Storage
```

---

# 3. Frontend Requirements

# Stack

- Next.js
- React
- TypeScript
- TailwindCSS
- Zustand
- Framer Motion

---

# Frontend Modules

## Authentication Module

Features:
- OAuth login;
- Google login;
- Apple login;
- session management;
- JWT token handling.

---

## Dashboard Module

Features:
- workout uploads;
- content previews;
- analytics charts;
- posting schedule;
- AI recommendations.

---

## Reel Editor Module

Features:
- timeline preview;
- subtitle editing;
- hook selection;
- music selection;
- export preview.

---

## Narrative Engine UI

Features:
- athlete persona settings;
- rivalry settings;
- content tone selection;
- conflict intensity;
- emotional mapping.

Examples:
- underdog;
- amateur vs elite;
- ultra mentality;
- discipline;
- pain-driven narrative.

---

# 4. Backend Requirements

# Stack

- Python
- FastAPI
- Node.js
- Redis
- Celery

---

# Backend Architecture

## API Gateway

Responsibilities:
- request routing;
- authentication;
- rate limiting;
- API aggregation.

---

## User Service

Responsibilities:
- user profile;
- subscriptions;
- athlete preferences;
- persona memory.

---

## Content Service

Responsibilities:
- caption generation;
- hook generation;
- hashtag generation;
- CTA generation.

---

## Narrative Engine Service

Core feature of platform.

Responsibilities:
- conflict detection;
- emotional amplification;
- athlete identity tracking;
- rival narrative generation;
- audience psychology mapping;
- storyline continuity.

The system identifies:
- tension;
- challenge;
- insecurity;
- ambition;
- controversy;
- polarizing content angles.

Example:

Input:
"Любитель тренируется рядом с профиками"

AI Output:
- “Когда любитель начинает раздражать элиту?”
- “Почему профики не любят таких как я?”
- “Мне говорят: ты не из этого уровня.”

---

## Video Processing Service

Responsibilities:
- video transcoding;
- scene detection;
- highlight extraction;
- subtitle generation;
- short-form clipping.

Libraries:
- FFmpeg;
- OpenCV;
- MoviePy.

---

## Analytics Service

Responsibilities:
- engagement tracking;
- content scoring;
- viral prediction;
- watch time analysis;
- retention analysis.

---

## Publishing Service

Responsibilities:
- Instagram publishing;
- TikTok publishing;
- YouTube Shorts publishing;
- scheduling;
- retry queue.

---

# 5. AI Requirements

# LLM Stack

## OpenAI GPT

Usage:
- hooks;
- captions;
- audience psychology;
- viral copy.

---

## Claude

Usage:
- long-form storytelling;
- emotional narrative;
- creator persona memory.

---

## Whisper

Usage:
- speech-to-text;
- voice extraction;
- subtitle generation.

---

## Gemini

Usage:
- multimodal analysis;
- video understanding;
- frame interpretation.

---

# AI Pipeline

```text
Video Upload
   ↓
Workout Analysis
   ↓
Speech Extraction
   ↓
Narrative Detection
   ↓
Conflict Analysis
   ↓
Hook Generation
   ↓
Caption Generation
   ↓
Reel Assembly
   ↓
Publishing
```

---

# 6. Narrative Intelligence Layer

# Core Concept

The platform must behave not only as a content generator.

It must behave as:
- media strategist;
- emotional editor;
- audience psychologist;
- personal brand architect.

---

# Narrative Categories

## Underdog Narrative

Examples:
- amateur vs professionals;
- self-made athlete;
- outsider entering elite space.

---

## Ultra Mentality Narrative

Examples:
- suffering;
- volume;
- fatigue;
- obsession;
- discipline.

---

## Rivalry Narrative

Examples:
- elite swimmers;
- experienced athletes;
- doubters;
- critics;
- professionals vs amateurs dynamic;
- outsider entering elite space.

Core narrative philosophy:

"Мне интересно, насколько далеко может зайти человек без профессионального прошлого."

Narrative examples:
- “Что будет, если любитель начнет тренироваться рядом с элитой?”
- “Может ли обычный человек зайти в elite masters?”
- “Где предел человека без спортивной школы?”
- “Когда любитель начинает раздражать профессионалов?”
- “Я хочу проверить, насколько далеко можно зайти без профессионального бэкграунда.”

---

# Emotional Detection

The system must identify:
- frustration;
- pride;
- obsession;
- insecurity;
- confidence;
- aggression;
- vulnerability.

---

# Viral Hook Engine

The system generates:
- controversial hooks;
- emotional hooks;
- challenge hooks;
- ego hooks;
- conflict-based hooks.

Examples:
- “Любителям нельзя тренироваться как профики?”
- “Почему меня бесят комментарии профиков?”
- “Я слишком медленный для elite masters?”
- “Я не должен плавать рядом с ними.”

---

# 7. Database Requirements

# Main Database

PostgreSQL.

---

# Tables

## Users

Fields:
- id;
- email;
- username;
- subscription_type;
- athlete_profile.

---

## Trainings

Fields:
- user_id;
- distance;
- pace;
- HR;
- swim_type;
- fatigue_score.

---

## Content

Fields:
- captions;
- hooks;
- scripts;
- reel_links.

---

## NarrativeMemory

Stores:
- athlete identity;
- recurring themes;
- rivalries;
- emotional triggers;
- viral patterns.

---

## Analytics

Stores:
- reach;
- engagement;
- saves;
- shares;
- retention.

---

# 8. Media Storage Requirements

# Object Storage

AWS S3.

---

# Stored Assets

- uploaded videos;
- processed reels;
- subtitles;
- thumbnails;
- AI drafts.

---

# CDN

CloudFront.

---

# 9. API Requirements

# External APIs

## Instagram Graph API

Usage:
- publishing;
- analytics;
- scheduling.

---

## TikTok API

Usage:
- upload;
- analytics.

---

## YouTube API

Usage:
- Shorts publishing;
- metadata.

---

## Garmin API

Usage:
- workout sync;
- swim metrics;
- HR analysis.

---

## Strava API

Usage:
- activity import;
- athlete history.

---

# 10. Security Requirements

# Authentication

- OAuth2;
- JWT;
- refresh tokens.

---

# Data Security

- encrypted storage;
- HTTPS only;
- secure secrets management.

---

# Privacy

- user-controlled publishing;
- media ownership;
- AI processing transparency.

---

# 11. Infrastructure Requirements

# Hosting

Frontend:
- Vercel.

Backend:
- Railway / AWS.

---

# Containers

Docker required.

---

# Queue System

Redis + Celery.

Used for:
- video rendering;
- AI jobs;
- subtitle generation;
- publishing queues.

---

# Monitoring

- Sentry;
- Prometheus;
- Grafana.

---

# 12. Performance Requirements

# Response Targets

- caption generation < 10 sec;
- hook generation < 5 sec;
- video analysis < 60 sec;
- reel export < 2 min.

---

# Scalability Targets

- 10k concurrent users;
- 100k video uploads/month;
- multi-region deployment.

---

# 13. AI Agent Architecture

# Agent Types

## Content Agent

Generates:
- captions;
- scripts;
- hooks.

---

## Narrative Agent

Builds:
- story arcs;
- rivalries;
- audience tension.

---

## Analytics Agent

Analyzes:
- engagement;
- viral probability;
- retention.

---

## Coach Agent

Analyzes:
- fatigue;
- recovery;
- training blocks.

---

## Trend Research Agent

Tracks:
- viral trends;
- audio trends;
- creator formats.

---

# 14. Monetization Infrastructure

# Payments

Stripe.

---

# Subscription Tiers

## Free
- limited exports;
- watermark.

## Pro
- unlimited AI;
- analytics;
- auto publish.

## Team
- multi-athlete;
- coach tools;
- agency features.

---

# 15. DevOps Requirements

# CI/CD

- GitHub Actions;
- automated deployment;
- rollback support.

---

# Environment Separation

- development;
- staging;
- production.

---

# Backup

- daily DB backups;
- media redundancy.

---

# 16. MVP Technical Scope

# Included in MVP

- video upload;
- AI captions;
- AI hooks;
- basic narrative engine;
- analytics dashboard;
- Instagram publishing.

---

# Excluded from MVP

- AI voiceover;
- multi-language;
- advanced editing;
- enterprise collaboration.

---

# 17. Long-Term Vision

Построить первую AI media operating system для athlete creators.

Платформа должна:
- понимать личность спортсмена;
- усиливать narrative;
- строить медийность;
- превращать спорт в контент-машину;
- помогать спортсменам конкурировать за внимание аудитории.

