"""26강. 선택한 사본의 app.py만 임시 폴더에 복사해 담당자별 목록을 검사합니다."""
from pathlib import Path
import os
import shutil
import subprocess
import sys
import tempfile


def check(path):
    with tempfile.TemporaryDirectory() as temp:
        folder = Path(temp)
        shutil.copyfile(path / "app.py", folder / "app.py")
        (folder / "stock.csv").write_text(
            "store,sku,name,qty\n시청점,M01,우유,0\n역전점,M01,우유,0\n"
            "역전점,B02,빵,0\n시청점,J03,주스,0\n시청점,C04,커피,0\n",
            encoding="utf-8",
        )

        def run(*args):
            result = subprocess.run(
                [sys.executable, "app.py", *args], cwd=folder, timeout=10,
                capture_output=True, text=True, encoding="utf-8",
                env=dict(os.environ, PYTHONIOENCODING="utf-8"),
            )
            if result.returncode:
                raise ValueError(f"{args} 실행 실패 {result.stderr.strip()}")
            return result.stdout.strip().splitlines()

        def expect(args, ids):
            lines = run(*args)
            if not lines or lines[-1] != f"{len(ids)}건":
                raise ValueError(f"{args} 건수 불일치 {lines}")
            actual = sorted(int(row.split()[0]) for row in lines[:-1])
            if actual != ids:
                raise ValueError(f"{args} 기대 {ids}, 실제 {actual}")
            print("OK", " ".join(args), actual)

        run("sync")
        for item, name in [("1","민지"), ("2","민지"), ("3","지호"), ("5","민지")]:
            run("assign", item, name)
        run("done", "5")
        expect(["list", "민지"], [1, 2])
        expect(["list", "지호"], [3])
        expect(["list", "미배정"], [4])
        expect(["list", "유빈"], [])
        expect(["list"], [1, 2, 3, 4])
        expect(["history"], [1, 2, 3, 4, 5])
        run("assign", "2", "지호")
        expect(["list", "민지"], [1])
        expect(["list", "지호"], [2, 3])


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("check_owner.py <실습 폴더>")
    try:
        check(Path(sys.argv[1]))
    except (OSError, ValueError, IndexError, subprocess.TimeoutExpired) as error:
        raise SystemExit(str(error))
