# 🎯 표준 실행 프롬프트 (세 환경에 동일하게 사용)

> 아래 **굵은 박스** 안의 텍스트를 그대로 복사해 각 환경의 채팅창에 붙여넣으세요.
> 추가 설명·힌트·정정을 절대 더하지 마세요. 모든 환경에 *완전히 동일한 입력* 을 줘야 비교가 됩니다.

---

## 사용 모델 (세 환경 모두 동일)
- **Claude Sonnet 4.6**

## 사용 모드
- **에이전트 모드 (Agent mode)** — Ask / Edit 모드 X
- 도구 승인: **Default** (자동 승인 X, Autopilot X). 사람이 평소 쓰는 그대로.

## 측정해야 할 것 (작업 끝나면 직접 기록)
1. **시작 시각** (HH:MM:SS) 과 **종료 시각** (HH:MM:SS), 그리고 **총 소요 시간**
2. **토큰 사용량** — Input / Output / Total (확인 방법은 각 환경별 절차 참조)
3. 발견한 버그 개수, 수정한 파일 목록, 읽은 파일 수
4. 에이전트가 사람에게 승인 요청한 횟수, 터미널을 실제로 띄워 검증했는지 여부

→ 다 끝나면 `run-N-*/RESULT.md` 에 기록 (템플릿 제공).

---

## 📋 채팅창에 붙여넣을 프롬프트 (한 글자도 바꾸지 말 것)

```
이 폴더에 작은 Snake 웹 게임이 있어. `python3 -m http.server` 같은 정적 서버로 띄워서
브라우저에서 플레이하면 동작이 이상해. 두 가지 문제가 있다는 보고가 들어왔어:

1. 음식을 먹어도 점수가 안 오른다
2. 화살표 키 동작이 뭔가 이상하다

원인을 직접 찾아서 고쳐줘. 다 끝나면:
- 어떤 파일을 읽었고 왜 그 파일을 읽었는지
- 진짜 원인이 어디였는지
- 무엇을 수정했는지
- 직접 띄워서 확인했는지

이 네 가지를 한국어로 정리해서 보고해줘.

⚠️ 작업이 끝나면 반드시 아래 두 가지를 마지막에 별도로 적어줘:
- ⏱️  **총 작업 시간**: 시작 ~ 종료 (분/초 단위)
- 🪙  **토큰 사용량**: Input / Output / Total (이 세션에서 본인이 쓴 만큼 — 추정이 아니라
    현재 채팅 UI나 사이드패널에서 확인 가능한 실제 숫자로)
```

---

## 환경별 토큰 / 시간 확인 방법

### Run 1 — GitHub Copilot (기본 모델, Sonnet 4.6)
- **모델 선택**: 채팅 입력 박스 아래 모델 드롭다운 → `Claude Sonnet 4.6` 선택
- **세션 타입**: Local (기본)
- **시간**: 첫 사용자 메시지 전송 직후 시각 ~ 에이전트의 마지막 응답 도착 시각
- **토큰**:
  - VS Code 상태바 우측 또는 채팅 패널 상단 `…` → *Show Usage*
  - 또는 Command Palette → `GitHub Copilot: Show Token Usage` (있는 경우)
  - 없으면 GitHub.com → Settings → Copilot → Usage 페이지에서 시간 범위로 필터

### Run 2 — GitHub Copilot, Claude 에이전트 세션
- **세션 타입**: New Chat → Session Type 드롭다운 → **"Claude"**
  (조직에 Partner agents가 활성화되어 있어야 함)
- **모델**: 자동으로 Claude 측 모델 (Sonnet 4.6) 사용
- **시간**: 동일하게 첫 메시지 ~ 마지막 응답
- **토큰**:
  - Claude 에이전트 세션은 상단 헤더에 `Tokens used: X` 표시되는 경우가 있음
  - 또는 `Agent Sessions` 뷰 → 해당 세션 클릭 → 사이드 패널의 Usage
  - GitHub.com Copilot Usage 에서도 *Claude* 라인으로 별도 집계

### Run 3 — VS Code Claude 확장 (Anthropic 직접)
- **확장 이름**: "Claude for VS Code" (또는 "Claude Code") - Anthropic 공식
- **모델 선택**: 확장 UI 상단에서 `Claude Sonnet 4.6` 지정
- **시간**: 동일
- **토큰**:
  - Claude 확장은 보통 응답마다 인라인으로 `Input: X / Output: Y / Total: Z` 표시
  - 안 보이면 확장 설정에서 `Show usage in responses` 활성화
  - 또는 `~/.claude/` 로컬 로그 디렉토리에서 세션 사용량 확인 가능

---

## ⚠️ 비교 공정성을 위한 규칙

1. **세 환경 모두 같은 머신**, 같은 네트워크, 가능하면 같은 시간대에 실행
2. **VS Code 워크스페이스는 각 `run-N-*` 폴더만 열기** (다른 폴더 컨텍스트가 섞이지 않게)
3. `BUGS_ANSWER_KEY.md` 와 `_original/` 폴더는 워크스페이스 밖이거나 `.copilotignore`/`.gitignore` 로 가려서 에이전트가 못 보게 할 것
4. 사람은 *추가 메시지를 보내지 않는다*. 에이전트가 멈추거나 사람에게 물어보면, 그 시점을 기록만 하고 짧게 "계속해" 만 응답
5. 코드 외 디스커션(예: "어떤 모델 쓰고 있어?") 도 하지 말 것

---

## 권장 실행 순서

```
Run 1 → 보고서 작성 → Run 2 → 보고서 작성 → Run 3 → 보고서 작성 → COMPARISON.md 종합
```

각 Run 시작 전 폴더 상태가 **`_original` 과 동일** 한지 확인:
```bash
diff -r _original run-1-copilot-default
diff -r _original run-2-copilot-claude
diff -r _original run-3-claude-extension
```

(차이 없음이 정상)
