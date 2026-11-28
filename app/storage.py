import json
from pathlib import Path

DATA_FILE = Path(__file__).parent.parent / "data" / "events.json"


def load_events() -> list[dict]:
    if not DATA_FILE.exists():
        return []
    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


# TODO 4.3: write save_events.
# Create the parent folder if needed, then write the list as JSON
# with indent=2 and encoding="utf-8".
def save_events(events: list[dict]) -> None:
    pass
