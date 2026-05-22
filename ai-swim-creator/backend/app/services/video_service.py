import random
import uuid


def process_video(file_path: str) -> dict:
    """Process a video file and return mock analysis results."""
    duration = round(random.uniform(15.0, 120.0), 1)
    num_scenes = random.randint(3, 8)

    scenes = []
    current_time = 0.0
    for i in range(num_scenes):
        scene_duration = round(duration / num_scenes, 1)
        scenes.append({
            "scene_id": i + 1,
            "start_time": round(current_time, 1),
            "end_time": round(current_time + scene_duration, 1),
            "description": random.choice([
                "Swimmer diving off the block",
                "Underwater dolphin kicks",
                "Freestyle stroke close-up",
                "Flip turn at the wall",
                "Sprint finish with timer",
                "Coach giving feedback on deck",
                "Stretching and warm-up on pool deck",
                "Backstroke start from the wall",
            ]),
            "energy_score": round(random.uniform(0.3, 1.0), 2),
        })
        current_time += scene_duration

    highlights = [s for s in scenes if s["energy_score"] > 0.7]
    if not highlights:
        highlights = [max(scenes, key=lambda s: s["energy_score"])]

    return {
        "video_id": str(uuid.uuid4()),
        "file_path": file_path,
        "duration_seconds": duration,
        "total_scenes": num_scenes,
        "scenes": scenes,
        "highlights": highlights,
        "suggested_clips": [
            {
                "start": h["start_time"],
                "end": h["end_time"],
                "reason": f"High energy scene: {h['description']}",
            }
            for h in highlights
        ],
        "quality": random.choice(["720p", "1080p", "4K"]),
    }
