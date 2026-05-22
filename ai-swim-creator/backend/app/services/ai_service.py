import random

from app.models.training import Training

_CAPTIONS = [
    "5AM alarm. Cold pool. No excuses. Dropped 2 seconds off my {swim_type} PR today. "
    "The water doesn't care about your feelings -- it only respects consistency.",
    "They said I'd never break {distance}m under {pace} min/100m. "
    "Today I did it with a heart rate of {heart_rate} bpm. Silence is the best response.",
    "Fatigue score: {fatigue_score}/10. Still showed up. Still pushed through. "
    "That's the difference between dreamers and swimmers.",
    "{distance}m of pure {swim_type} work today. Every stroke deliberate, every turn aggressive. "
    "The clock doesn't lie and neither does the effort.",
    "When your body says stop but your mind says one more rep. "
    "{swim_type} session: {distance}m at {pace} pace. Building something nobody can take away.",
]

_HOOKS = [
    "POV: You wake up at 5AM to swim {distance}m while everyone else sleeps",
    "I just swam {distance}m of {swim_type} and here's what happened...",
    "Nobody talks about the lonely 5AM pool sessions. Here's mine.",
    "Watch me turn a {fatigue_score}/10 fatigue day into a PR session",
    "The moment I realized {swim_type} is 90% mental and 10% physical",
    "Swimming {distance}m hits different when your heart rate is at {heart_rate}",
]

_HASHTAGS_POOL = [
    "#SwimLife", "#SwimmerMindset", "#PoolGrind", "#SwimTraining",
    "#MorningSwim", "#SwimFast", "#LapSwimmer", "#SwimMotivation",
    "#WaterIsMyTherapy", "#SwimHard", "#ChlorineDreams", "#SwimCreator",
    "#AthleteBrand", "#SwimTok", "#SwimReels", "#PRAlert",
    "#NeverMissASession", "#SwimCoach", "#CompetitiveSwimming",
    "#OpenWaterSwimming", "#FreestyleSwimmer", "#ButterflyGang",
]

_CTAS = [
    "Drop a time you surprised yourself in the pool",
    "Save this for your next hard training day",
    "Tag a swimmer who needs to see this",
    "Follow for daily swim content and training tips",
    "Comment your current PR -- let's build together",
    "Share this with someone who thinks swimming is easy",
]


def _format_template(template: str, training: Training) -> str:
    return template.format(
        distance=training.distance,
        pace=training.pace,
        heart_rate=training.heart_rate,
        swim_type=training.swim_type,
        fatigue_score=training.fatigue_score,
    )


def generate_caption(training: Training) -> str:
    template = random.choice(_CAPTIONS)
    return _format_template(template, training)


def generate_hook(training: Training) -> str:
    template = random.choice(_HOOKS)
    return _format_template(template, training)


def generate_hashtags() -> str:
    selected = random.sample(_HASHTAGS_POOL, k=min(8, len(_HASHTAGS_POOL)))
    return " ".join(selected)


def generate_cta() -> str:
    return random.choice(_CTAS)


def generate_script(training: Training) -> str:
    hook = generate_hook(training)
    return (
        f"[HOOK] {hook}\n\n"
        f"[BODY] Today's session: {training.distance}m {training.swim_type}. "
        f"Pace: {training.pace} min/100m. Heart rate peaked at {training.heart_rate} bpm. "
        f"Fatigue was at {training.fatigue_score}/10 but I pushed through every set. "
        f"Here's what I learned about racing through discomfort...\n\n"
        f"[CTA] {generate_cta()}"
    )
