"""안내서 제작 전 필요한 파일이 승인한 버전인지 확인합니다."""
from pathlib import Path
from hashlib import sha256
import json
import sys

root = Path(__file__).resolve().parent
files = ("decisions.md", "spec.md", "app.py", "stock.csv")
manifest = root / "approved.json"


def snapshot():
    return {name: sha256((root / name).read_bytes()).hexdigest() for name in files}


def main(args):
    if args == ["--record"]:
        # 학생이 검증한 초기 사본에서 한 번만 생성합니다.
        values = snapshot()
        with manifest.open("x", encoding="utf-8") as stream:
            json.dump(values, stream, indent=2)
        print("Recorded: approved.json")
        return 0
    if args:
        raise SystemExit("check_materials.py [--record]")
    expected = json.loads(manifest.read_text(encoding="utf-8"))
    actual = snapshot()
    changed = [name for name in files if actual[name] != expected.get(name)]
    if changed:
        print("Changed:", ", ".join(changed), file=sys.stderr)
        return 1
    for name in files:
        print("OK:", name, actual[name][:12])
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main(sys.argv[1:]))
    except (OSError, ValueError, AttributeError) as error:
        print("Cannot verify:", error, file=sys.stderr)
        sys.exit(2)
