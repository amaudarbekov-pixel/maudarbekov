import random

from app.models.training import Training

_NARRATIVE_CATEGORIES = {
    "underdog": {
        "description": "The swimmer who defies expectations and proves doubters wrong",
        "hooks": [
            "They told me I'd never make it to finals. Watch this.",
            "From last place to lane 4. Here's how.",
            "Nobody believed in the kid from the slow lane.",
        ],
        "emotional_state": "determined",
    },
    "ultra": {
        "description": "The relentless endurance machine who thrives on volume and pain",
        "hooks": [
            "10,000m before breakfast. Just another Tuesday.",
            "When the set says 40x100, you don't ask why. You ask how fast.",
            "Ultra-distance isn't a training plan. It's a lifestyle.",
        ],
        "emotional_state": "relentless",
    },
    "rivalry": {
        "description": "The competitor fueled by head-to-head battles and lane matchups",
        "hooks": [
            "Same heat. Same lane. Different outcome this time.",
            "My rival posted a 54.2. I just went 53.8.",
            "Every race is personal when you're chasing someone.",
        ],
        "emotional_state": "competitive",
    },
    "comeback": {
        "description": "The athlete returning from injury, burnout, or time away",
        "hooks": [
            "First time back in the water after 6 months. Everything hurt. Everything mattered.",
            "They said my shoulder would never hold up again. 3000m later...",
            "Coming back is harder than starting. But I'm here.",
        ],
        "emotional_state": "resilient",
    },
}


def analyze_narrative(training: Training, athlete_profile: dict | None = None) -> dict:
    """Analyze a training session and return narrative insights (mock)."""
    if training.fatigue_score >= 7:
        category_key = "ultra"
    elif training.distance >= 3000:
        category_key = "ultra"
    elif training.fatigue_score <= 3 and training.pace < 1.5:
        category_key = "rivalry"
    else:
        category_key = random.choice(list(_NARRATIVE_CATEGORIES.keys()))

    category = _NARRATIVE_CATEGORIES[category_key]

    return {
        "category": category_key,
        "description": category["description"],
        "emotional_state": category["emotional_state"],
        "suggested_hooks": category["hooks"],
        "training_summary": {
            "distance": training.distance,
            "swim_type": training.swim_type,
            "intensity": "high" if training.heart_rate > 160 else "moderate" if training.heart_rate > 130 else "low",
            "fatigue_level": "extreme" if training.fatigue_score >= 8 else "high" if training.fatigue_score >= 5 else "manageable",
        },
        "content_angles": [
            f"Focus on the {category_key} narrative -- audiences love this arc",
            f"Highlight the {training.swim_type} specifics for swim-savvy followers",
            "Add a personal reflection to boost saves and shares",
        ],
    }
