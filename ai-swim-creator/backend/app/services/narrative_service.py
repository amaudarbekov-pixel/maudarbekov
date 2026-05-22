"""
Narrative Intelligence Engine.
Analyzes training data + athlete profile → determines narrative strategy.
Based on PRD: underdog, ultra mentality, rivalry, comeback narratives.
"""

import random

from app.models.training import Training

_NARRATIVES = {
    "underdog": {
        "description": "Любитель бросает вызов элите. Спортсмен без профессионального прошлого входит в мир профиков.",
        "emotional_state": "determined",
        "tone": "провокационный, вдохновляющий",
        "hooks_ru": [
            "Любителям нельзя тренироваться как профики?",
            "Мне говорят: ты не из этого уровня. Посмотрим.",
            "Когда любитель начинает раздражать элиту",
            "Я не должен плавать рядом с ними. Но я плаваю.",
            "Что будет если обычный человек зайдёт в elite masters?",
            "Профики смеются. Я тренируюсь. Время покажет.",
        ],
        "themes": [
            "amateur vs professional",
            "self-made athlete",
            "outsider в элитном пространстве",
            "доказать что возможно",
        ],
    },
    "ultra": {
        "description": "Ультра-ментальность. Объём, боль, усталость, одержимость, дисциплина.",
        "emotional_state": "relentless",
        "tone": "жёсткий, без сантиментов",
        "hooks_ru": [
            "10000м до завтрака. Просто вторник.",
            "Усталость {fatigue_score}/10. Я продолжаю. Это не храбрость — это привычка.",
            "Когда сет говорит 40x100 — ты не спрашиваешь зачем",
            "Мне интересно где мой предел. Пока не нашёл.",
            "Плавать через боль — это не подвиг. Это расписание.",
            "Объём решает. {distance}м сегодня. И завтра столько же.",
        ],
        "themes": [
            "suffering as craft",
            "volume training",
            "obsession",
            "discipline > motivation",
        ],
    },
    "rivalry": {
        "description": "Конкуренция. Соперничество. Гонка лицом к лицу.",
        "emotional_state": "competitive",
        "tone": "напряжённый, заряженный",
        "hooks_ru": [
            "Одна дорожка. Один соперник. Разный результат.",
            "Он выплыл 54.2. Я — 53.8. Без слов.",
            "Каждый заплыв — это личное когда рядом тот кого ты хочешь обогнать",
            "Почему меня бесят комментарии профиков?",
            "Я слишком медленный для elite masters?",
        ],
        "themes": [
            "head-to-head",
            "proving doubters wrong",
            "silent rivalry",
            "competitive fire",
        ],
    },
    "comeback": {
        "description": "Возвращение после травмы, перерыва или выгорания.",
        "emotional_state": "resilient",
        "tone": "честный, уязвимый, сильный",
        "hooks_ru": [
            "Первый раз в воде после 6 месяцев. Всё болит. Всё важно.",
            "Говорили плечо не выдержит. 3000м позже...",
            "Вернуться сложнее чем начать. Но я здесь.",
            "Я бросил плавание. Потом бассейн позвал обратно.",
        ],
        "themes": [
            "injury comeback",
            "burnout recovery",
            "finding purpose again",
            "second chapter",
        ],
    },
    "grind": {
        "description": "Ежедневная рутина. Без драмы. Системная работа.",
        "emotional_state": "focused",
        "tone": "спокойный, уверенный",
        "hooks_ru": [
            "Никакого подвига. Просто ещё один день в бассейне.",
            "Рутина > мотивация. {distance}м каждый день.",
            "Вот как выглядит прогресс: скучно но эффективно",
            "Не каждый день рекорд. Но каждый день — шаг.",
        ],
        "themes": [
            "consistency > intensity",
            "boring work wins",
            "daily commitment",
        ],
    },
}

# ── Emotional detection ──────────────────────────────────────────────

_EMOTIONS = {
    "frustration": {"triggers": ["fatigue >= 8", "pace > target"], "content_angle": "Покажи борьбу. Аудитория любит честность."},
    "pride": {"triggers": ["PR", "big distance"], "content_angle": "Празднуй. Делись. Вдохновляй."},
    "obsession": {"triggers": ["daily training", "extreme volume"], "content_angle": "Покажи одержимость. Это поляризует — и это хорошо."},
    "insecurity": {"triggers": ["comparison", "slow pace"], "content_angle": "Уязвимость = вовлечение. Не скрывай сомнения."},
    "confidence": {"triggers": ["fast pace", "low fatigue"], "content_angle": "Доминируй. Покажи силу."},
}


def _detect_emotion(training: Training) -> tuple[str, str]:
    if training.fatigue_score >= 8 and training.heart_rate >= 170:
        return "frustration", _EMOTIONS["frustration"]["content_angle"]
    if training.distance >= 5000:
        return "obsession", _EMOTIONS["obsession"]["content_angle"]
    if training.pace < 1.3 and training.fatigue_score <= 4:
        return "confidence", _EMOTIONS["confidence"]["content_angle"]
    if training.distance >= 3000 and training.fatigue_score <= 5:
        return "pride", _EMOTIONS["pride"]["content_angle"]
    if training.fatigue_score >= 6:
        return "frustration", _EMOTIONS["frustration"]["content_angle"]
    return "confidence", _EMOTIONS["confidence"]["content_angle"]


def _select_narrative(training: Training) -> str:
    if training.fatigue_score >= 8 and training.distance >= 3000:
        return "ultra"
    if training.fatigue_score >= 7:
        return "ultra"
    if training.distance >= 5000:
        return "ultra"
    if training.pace < 1.3 and training.fatigue_score <= 4:
        return "rivalry"
    if training.fatigue_score <= 3 and training.distance < 2000:
        return "grind"
    return random.choice(["underdog", "rivalry", "comeback", "grind"])


def analyze_narrative(training: Training, athlete_profile: dict | None = None) -> dict:
    """Analyze training → narrative strategy + content recommendations."""
    category_key = _select_narrative(training)
    narrative = _NARRATIVES[category_key]
    emotion, emotion_angle = _detect_emotion(training)

    # Format hooks with training data
    hooks = []
    for h in narrative["hooks_ru"]:
        try:
            hooks.append(h.format(
                distance=int(training.distance),
                pace=training.pace,
                heart_rate=training.heart_rate,
                fatigue_score=training.fatigue_score,
                swim_type=training.swim_type,
            ))
        except (KeyError, IndexError):
            hooks.append(h)

    # Intensity analysis
    if training.heart_rate >= 170:
        intensity = "extreme"
    elif training.heart_rate >= 150:
        intensity = "high"
    elif training.heart_rate >= 130:
        intensity = "moderate"
    else:
        intensity = "low"

    # Viral probability estimate
    viral_score = 0
    if category_key in ("underdog", "ultra"):
        viral_score += 30
    if emotion in ("frustration", "obsession"):
        viral_score += 20
    if training.distance >= 5000:
        viral_score += 15
    if training.fatigue_score >= 8:
        viral_score += 15
    if training.heart_rate >= 170:
        viral_score += 10
    viral_score = min(viral_score + random.randint(5, 15), 100)

    return {
        "category": category_key,
        "description": narrative["description"],
        "emotional_state": emotion,
        "emotional_angle": emotion_angle,
        "tone": narrative["tone"],
        "suggested_hooks": hooks,
        "suggested_themes": narrative["themes"],
        "training_summary": {
            "distance": int(training.distance),
            "swim_type": training.swim_type,
            "intensity": intensity,
            "fatigue_level": (
                "extreme" if training.fatigue_score >= 8
                else "high" if training.fatigue_score >= 5
                else "manageable"
            ),
        },
        "content_strategy": {
            "best_narrative": category_key,
            "viral_probability": viral_score,
            "recommended_platforms": _recommend_platforms(training, category_key),
            "posting_tip": _posting_tip(category_key, emotion),
        },
    }


def _recommend_platforms(training: Training, narrative: str) -> list[str]:
    platforms = ["instagram"]
    if narrative in ("underdog", "ultra") or training.fatigue_score >= 7:
        platforms.append("tiktok")
    if training.distance >= 3000:
        platforms.append("youtube_shorts")
    return platforms


def _posting_tip(narrative: str, emotion: str) -> str:
    tips = {
        "underdog": "Пости в прайм-тайм (18-21). Underdog stories набирают больше saves.",
        "ultra": "Раннее утро (6-8) или поздний вечер. Аудитория ценит хардкор.",
        "rivalry": "Среда или пятница — дни соревновательного настроя аудитории.",
        "comeback": "Воскресенье. Люди рефлексируют и откликаются на comeback stories.",
        "grind": "Стабильно каждый день. Consistency = алгоритм Instagram любит тебя.",
    }
    return tips.get(narrative, "Пости регулярно. Алгоритм награждает consistency.")
