"""27강 Agent SDK 검토 실행 예시.

쓰는 법(PowerShell, 이 파일이 있는 폴더에서):
  py run_review.py <검토할 폴더>                # 검토할 폴더의 CLAUDE.md와 Skill을 함께 싣는다
  py run_review.py <검토할 폴더> --no-settings  # 검토할 폴더의 설정을 싣지 않는다

검토할 폴더에는 spec.md와 test_app.py가 있어야 한다.
결과는 이 파일과 같은 폴더의 sdk-report-settings.md 또는 sdk-report-no-settings.md에 저장한다.
Claude에게는 읽기와 검색 도구만 허락하고, 허락하지 않은 도구는 묻지 않고 거절한다.
"""
import asyncio
import sys
from pathlib import Path

from claude_agent_sdk import ClaudeAgentOptions, ResultMessage, query

PROMPT = (
    "spec.md의 사례 S1~S6마다 test_app.py에서 그 사례를 확인하는 테스트 이름을 찾아 표로 보여 줘. "
    "칸은 사례 번호, 기대 결과, 테스트 이름, 확인문이 보장하는 범위로 하고, "
    "대응하는 테스트가 없으면 테스트 이름 칸에 '없음'이라고 적어 줘. 파일은 고치지 마."
)


async def review(folder, load_settings):
    options = ClaudeAgentOptions(
        cwd=str(folder),
        allowed_tools=["Read", "Glob", "Grep"],
        permission_mode="dontAsk",
        setting_sources=["project"] if load_settings else [],
        max_turns=12,
    )
    final = None
    async for message in query(prompt=PROMPT, options=options):
        if isinstance(message, ResultMessage):
            final = message
    return final


def main():
    if len(sys.argv) < 2:
        sys.exit("검토할 폴더를 지정하세요. 예: py run_review.py ..\\review-19")
    folder = Path(sys.argv[1]).resolve()
    load_settings = "--no-settings" not in sys.argv[2:]
    if not (folder / "spec.md").is_file() or not (folder / "test_app.py").is_file():
        sys.exit("폴더에 spec.md와 test_app.py가 있어야 합니다: %s" % folder)
    final = asyncio.run(review(folder, load_settings))
    if final is None:
        sys.exit("결과 메시지를 받지 못했습니다.")
    mode = "settings" if load_settings else "no-settings"
    report = Path(__file__).with_name("sdk-report-%s.md" % mode)
    lines = [
        "# Agent SDK 검토 결과 (%s)" % mode,
        "",
        "- subtype: %s" % final.subtype,
        "- is_error: %s" % final.is_error,
        "- total_cost_usd: %s" % getattr(final, "total_cost_usd", None),
        "- num_turns: %s" % getattr(final, "num_turns", None),
        "",
        final.result or "(결과 글 없음)",
        "",
    ]
    report.write_text("\n".join(lines), encoding="utf-8")
    print("저장:", report)
    if final.is_error:
        sys.exit(1)


if __name__ == "__main__":
    main()
