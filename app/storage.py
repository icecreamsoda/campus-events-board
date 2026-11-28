import json
from pathlib import Path

DATA_FILE = Path(__file__).parent.parent / "data" / "events.json"


def load_events() -> list[dict]:
    if not DATA_FILE.exists():
        return []
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


def save_events(events: list[dict]) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(
        json.dumps(events, indent=2),
        encoding="utf-8",
    )
