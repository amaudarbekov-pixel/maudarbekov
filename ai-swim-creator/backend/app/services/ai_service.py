"""
AI Content Generation Engine — local, no external APIs.
Generates Instagram/TikTok/YouTube content from swim training data.
Uses template engine with narrative intelligence + training context.
"""

import random
from datetime import datetime

from app.models.training import Training


# ── Intensity detection ──────────────────────────────────────────────

def _intensity(training: Training) -> str:
    if training.heart_rate >= 170 or training.fatigue_score >= 8:
        return "extreme"
    if training.heart_rate >= 150 or training.fatigue_score >= 6:
        return "high"
    if training.heart_rate >= 130:
        return "moderate"
    return "easy"


def _pace_label(pace: float) -> str:
    if pace < 1.2:
        return "sprint"
    if pace < 1.5:
        return "fast"
    if pace < 2.0:
        return "steady"
    return "endurance"


def _time_of_day() -> str:
    hour = datetime.now().hour
    if hour < 6:
        return "night"
    if hour < 10:
        return "morning"
    if hour < 14:
        return "midday"
    if hour < 18:
        return "afternoon"
    return "evening"


# ── Captions ─────────────────────────────────────────────────────────

_CAPTIONS_RU = {
    "extreme": [
        "{distance}м. Пульс {heart_rate}. Усталость {fatigue_score}/10. Тело говорит стоп — разум говорит ещё. Вот что отличает тех кто плавает от тех кто мечтает.",
        "Сегодня {swim_type} вынес меня. {distance}м на грани. {heart_rate} ударов в минуту. Но я не остановился. Потому что слабость — это выбор.",
        "Когда все ушли с дорожки — я остался. {distance}м. {fatigue_score}/10 по усталости. Это не тренировка. Это характер.",
        "Хочешь узнать свой предел? Проплыви {distance}м {swim_type} при пульсе {heart_rate}. Потом поговорим.",
    ],
    "high": [
        "{distance}м {swim_type}. Темп {pace}/100м. Пульс {heart_rate}. Не самый лёгкий день, но самый честный.",
        "Просыпаюсь. Бассейн. {distance}м. Без отговорок. Хлорка — мой утренний кофе.",
        "Сегодня было тяжело. {swim_type}, {distance}м, пульс уходил в {heart_rate}. Но я проплыл каждый метр. И это главное.",
        "{distance}м на одном характере. Усталость {fatigue_score}/10 — но я сделал это быстрее чем вчера.",
    ],
    "moderate": [
        "{distance}м {swim_type}. Спокойно. Технично. В темпе {pace}/100м. Не каждая тренировка должна убивать — иногда нужно строить.",
        "Рабочая тренировка. {distance}м, пульс {heart_rate}. Без драмы. Без подвигов. Просто ежедневная работа которая делает разницу.",
        "Сегодня {swim_type}: {distance}м на автомате. Тело знает что делать. Осталось не мешать.",
    ],
    "easy": [
        "Recovery day. {distance}м {swim_type} в лёгком темпе. Тело восстанавливается — мозг перезагружается.",
        "{distance}м на расслабоне. Иногда лучшая тренировка — та, где ты не ломаешь себя.",
        "Откат. {distance}м {swim_type}. Пульс {heart_rate}. Завтра будет война — сегодня отдых.",
    ],
}

_CAPTIONS_EN = {
    "extreme": [
        "{distance}m. HR {heart_rate}. Fatigue {fatigue_score}/10. Body says stop — mind says one more. That's what separates swimmers from dreamers.",
        "Today's {swim_type} destroyed me. {distance}m on the edge. {heart_rate} bpm. But I didn't stop. Because weakness is a choice.",
        "When everyone left the lane — I stayed. {distance}m. {fatigue_score}/10 fatigue. This isn't training. This is character.",
    ],
    "high": [
        "{distance}m {swim_type}. Pace {pace}/100m. HR {heart_rate}. Not the easiest day, but the most honest one.",
        "Wake up. Pool. {distance}m. No excuses. Chlorine is my morning coffee.",
        "{distance}m on pure willpower. Fatigue {fatigue_score}/10 — but faster than yesterday.",
    ],
    "moderate": [
        "{distance}m {swim_type}. Calm. Technical. {pace}/100m pace. Not every session needs to destroy you.",
        "Working session. {distance}m, HR {heart_rate}. No drama. Just daily work that makes the difference.",
    ],
    "easy": [
        "Recovery day. {distance}m {swim_type} easy pace. Body recovers — mind recharges.",
        "{distance}m chill. Sometimes the best workout is the one where you don't break yourself.",
    ],
}

# ── Hooks ────────────────────────────────────────────────────────────

_HOOKS_RU = {
    "extreme": [
        "Пульс {heart_rate}. Тело отказывает. Я продолжаю. Смотри что было дальше",
        "Я чуть не сдох на {distance}м {swim_type}. Вот как это выглядело",
        "{fatigue_score}/10 по усталости. Профики говорят отдыхай. Я говорю нет",
        "Когда любитель тренируется как элита — вот что происходит",
    ],
    "high": [
        "5 утра. Пустой бассейн. {distance}м впереди. Кто ещё так живёт?",
        "Проплыл {distance}м {swim_type} за одну тренировку. Реакция тренера:",
        "Мне говорят я перетренировываюсь. Я говорю — я только начал",
        "{distance}м при пульсе {heart_rate}. Любитель или уже нет?",
    ],
    "moderate": [
        "Вот как выглядят {distance}м {swim_type} когда ты делаешь это каждый день",
        "Тренировка которую никто не увидит в highlights. Но именно она делает результат",
        "Не каждый день рекорд. Но каждый день — шаг вперёд",
    ],
    "easy": [
        "Recovery — это не лень. Вот почему я плыву медленно сегодня",
        "Иногда нужно замедлиться чтобы ускориться",
    ],
}

_HOOKS_EN = {
    "extreme": [
        "HR {heart_rate}. Body failing. I keep going. Watch what happened next",
        "I almost died doing {distance}m {swim_type}. Here's the footage",
        "{fatigue_score}/10 fatigue. Coaches say rest. I say no",
        "When an amateur trains like elite — this happens",
    ],
    "high": [
        "5AM. Empty pool. {distance}m ahead. Who else lives like this?",
        "Swam {distance}m {swim_type} in one session. Coach's reaction:",
        "They say I'm overtraining. I say I'm just getting started",
    ],
    "moderate": [
        "What {distance}m {swim_type} looks like when you do it every day",
        "The workout nobody sees. But the one that builds results",
    ],
    "easy": [
        "Recovery isn't laziness. Here's why I swim slow today",
        "Sometimes you slow down to speed up",
    ],
}

# ── Hashtags ─────────────────────────────────────────────────────────

_HASHTAGS = {
    "instagram": {
        "base": ["#SwimLife", "#SwimTraining", "#SwimMotivation", "#SwimCreator", "#AthleteBrand"],
        "type": {
            "freestyle": ["#Freestyle", "#FrontCrawl", "#FreestyleSwimmer"],
            "backstroke": ["#Backstroke", "#BackstrokeSwimmer"],
            "breaststroke": ["#Breaststroke", "#BreaststrokeSwimmer"],
            "butterfly": ["#Butterfly", "#ButterflyGang", "#FlySwimmer"],
            "open_water": ["#OpenWater", "#OpenWaterSwimming", "#WildSwimming", "#OWS"],
            "IM": ["#IM", "#IndividualMedley", "#IMSwimmer"],
            "sprint": ["#SprintSwimmer", "#SwimFast", "#SprintSet"],
            "distance": ["#DistanceSwimmer", "#Endurance", "#LongDistance"],
        },
        "intensity": {
            "extreme": ["#BeastMode", "#NoExcuses", "#SwimHard", "#PainCave", "#GrindMode"],
            "high": ["#MorningSwim", "#PoolGrind", "#SwimHard", "#PRAlert"],
            "moderate": ["#ConsistencyWins", "#DailySwim", "#ProcessOverResults"],
            "easy": ["#RecoveryDay", "#ActiveRecovery", "#SwimSmart"],
        },
        "viral": ["#SwimTok", "#SwimReels", "#AthleteCreator", "#FitnessMotivation", "#5AMClub"],
    },
    "tiktok": {
        "base": ["#swimtok", "#swimtraining", "#swimmer", "#swimlife"],
        "viral": ["#fyp", "#foryou", "#viral", "#athletecheck", "#5amclub", "#grindset"],
    },
    "youtube": {
        "base": ["#swimming", "#swimtraining", "#athlete", "#workout"],
        "viral": ["#shorts", "#swimshorts", "#motivation"],
    },
}

# ── CTA ──────────────────────────────────────────────────────────────

_CTAS_RU = [
    "Напиши в комментариях свой рекорд на {swim_type} 💬",
    "Сохрани для мотивации на следующую тренировку 🔖",
    "Отметь пловца который поймёт 🏊",
    "Подпишись — каждый день новый контент из бассейна",
    "Как думаешь, реально для любителя? Пиши честно 👇",
    "Поделись с другом который думает что плавание — это легко",
    "Ставь ❤️ если ты тоже встаёшь ради бассейна в 5 утра",
]

_CTAS_EN = [
    "Drop your {swim_type} PR in the comments 💬",
    "Save this for your next hard training day 🔖",
    "Tag a swimmer who needs to see this 🏊",
    "Follow for daily swim content",
    "Think an amateur can do this? Be honest 👇",
    "Share with someone who thinks swimming is easy",
]

# ── Script (reel structure) ──────────────────────────────────────────

_SCRIPT_TEMPLATES_RU = [
    (
        "[ХООК — 0-3 сек]\n{hook}\n\n"
        "[КОНТЕКСТ — 3-8 сек]\n"
        "Сегодня: {distance}м {swim_type}. Темп {pace}/100м.\n"
        "Пульс доходил до {heart_rate}. Усталость на {fatigue_score}/10.\n\n"
        "[КУЛЬМИНАЦИЯ — 8-20 сек]\n"
        "{climax}\n\n"
        "[CTA — 20-25 сек]\n{cta}"
    ),
    (
        "[ВИЗУАЛ: Камера на бассейн, тишина]\n"
        "[ТЕКСТ НА ЭКРАНЕ]: {hook}\n\n"
        "[НАРЕЗКА ТРЕНИРОВКИ]\n"
        "• {distance}м {swim_type}\n"
        "• Темп: {pace}/100м\n"
        "• Пульс: {heart_rate} bpm\n"
        "• Усталость: {fatigue_score}/10\n\n"
        "[ФИНАЛ — крупный план, тяжёлое дыхание]\n"
        "[ТЕКСТ]: {cta}"
    ),
]

_CLIMAX_RU = {
    "extreme": [
        "На последних 200 метрах тело выключилось. Но я не вылез из воды. Потому что именно здесь рождается результат — за гранью того, что ты считаешь своим пределом.",
        "Был момент когда я хотел остановиться. Но вспомнил зачем начал. И проплыл ещё 500 метров.",
        "Профики тренируются так каждый день. Я — любитель. Но я решил узнать, где мой предел. Пока не нашёл.",
    ],
    "high": [
        "Это была не самая сложная тренировка. Но это была самая важная — потому что я снова пришёл.",
        "Прогресс не в рекордах. Прогресс — в том что ты делаешь когда не хочется.",
        "Каждый метр — инвестиция. Не в медали. В человека которым я хочу стать.",
    ],
    "moderate": [
        "Не каждый день рекорд. Не каждый день подвиг. Но каждый день — это фундамент.",
        "Тренировка на автомате. Тело помнит. Мышцы работают. Это и есть мастерство — когда сложное становится привычным.",
    ],
    "easy": [
        "Сегодня я дал себе отдых. Потому что восстановление — это часть тренировки, а не слабость.",
        "Медленные метры сегодня = быстрые метры завтра.",
    ],
}

# ── Public API ───────────────────────────────────────────────────────

def _fmt(template: str, training: Training, **extra) -> str:
    data = {
        "distance": int(training.distance),
        "pace": training.pace,
        "heart_rate": training.heart_rate,
        "swim_type": training.swim_type,
        "fatigue_score": training.fatigue_score,
    }
    data.update(extra)
    return template.format(**data)


def generate_caption(training: Training, lang: str = "ru") -> str:
    intensity = _intensity(training)
    pool = _CAPTIONS_RU if lang == "ru" else _CAPTIONS_EN
    templates = pool.get(intensity, pool.get("moderate", [""]))
    template = random.choice(templates)
    return _fmt(template, training)


def generate_hook(training: Training, lang: str = "ru") -> str:
    intensity = _intensity(training)
    pool = _HOOKS_RU if lang == "ru" else _HOOKS_EN
    templates = pool.get(intensity, pool.get("moderate", [""]))
    template = random.choice(templates)
    return _fmt(template, training)


def generate_hashtags(training: Training = None, platform: str = "instagram") -> str:
    plat = _HASHTAGS.get(platform, _HASHTAGS["instagram"])
    tags = list(plat.get("base", []))

    if training and platform == "instagram":
        swim_type = training.swim_type.lower().replace(" ", "_")
        type_tags = plat.get("type", {}).get(swim_type, [])
        tags.extend(type_tags)

        intensity = _intensity(training) if training else "moderate"
        intensity_tags = plat.get("intensity", {}).get(intensity, [])
        tags.extend(intensity_tags)

    tags.extend(random.sample(plat.get("viral", []), k=min(3, len(plat.get("viral", [])))))

    seen = set()
    unique = []
    for t in tags:
        if t.lower() not in seen:
            seen.add(t.lower())
            unique.append(t)

    return " ".join(unique[:15])


def generate_cta(training: Training = None, lang: str = "ru") -> str:
    pool = _CTAS_RU if lang == "ru" else _CTAS_EN
    cta = random.choice(pool)
    if training:
        return _fmt(cta, training)
    return cta


def generate_script(training: Training, lang: str = "ru") -> str:
    intensity = _intensity(training)
    hook = generate_hook(training, lang)
    cta = generate_cta(training, lang)

    if lang == "ru":
        climax_pool = _CLIMAX_RU.get(intensity, _CLIMAX_RU["moderate"])
        climax = random.choice(climax_pool)
        template = random.choice(_SCRIPT_TEMPLATES_RU)
        return _fmt(template, training, hook=hook, cta=cta, climax=climax)
    else:
        # Simplified EN script
        return (
            f"[HOOK] {hook}\n\n"
            f"[BODY] Today: {int(training.distance)}m {training.swim_type}. "
            f"Pace {training.pace}/100m. HR peaked at {training.heart_rate} bpm. "
            f"Fatigue {training.fatigue_score}/10.\n\n"
            f"[CTA] {cta}"
        )
