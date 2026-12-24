#!/usr/bin/env python3
"""Generate web/data/study.json for submarine-hvdc-vs-hvac-breakeven-km."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "hvdc-subsea-v1",
  "dists": [
    20,
    40,
    60,
    80,
    100,
    140
  ],
  "defaults": {
    "conv_m": 260,
    "ac_m_km": 6.5,
    "dc_m_km": 2.9,
    "ac_end_m": 45
  }
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
