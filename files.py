"""Run beside a notes.json file in the format shown in Case 004."""
from pathlib import Path
import json


def read_title(path):
    raw = path.read_text(encoding="utf-8")
    notes = json.loads(raw)
    return notes[0]["title"]


if __name__ == '__main__':
    print(read_title(Path("notes.json")))
