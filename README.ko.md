# Copilot Harness Compare — 같은 모델, 다른 하네스

> English version → [README.md](README.md)

이 저장소는 한 가지 질문을 재현 가능한 작은 실험으로 확인하기 위해 만들었습니다.

**완전히 같은 LLM(Claude Sonnet 4.6)을 쓰더라도, Copilot / Copilot Claude 세션 / Claude VS Code 확장처럼 서로 다른 에이전트 하네스를 거치면 결과가 얼마나 달라질까?**

여기서 말하는 *하네스(harness)* 는 모델 주변의 모든 실행 환경입니다. 시스템 프롬프트, 도구 세트, 워크스페이스 컨텍스트 수집 방식, 파일 편집 방식, 승인 정책, 스트리밍 UI, 프롬프트 캐시, 터미널 사용 방식 등이 모두 포함됩니다.

이 저장소에는 일부러 버그를 심어둔 아주 작은 Snake 웹 게임과, 세 환경에서 동일한 프롬프트로 비교할 수 있는 절차가 들어 있습니다.

---

## 빠른 요약

1. `_original/` 은 기준 원본입니다. 작은 ES 모듈 11개로 나뉜 Snake 게임이고, 일부러 버그가 들어 있습니다.
2. `run-1-copilot-default/`, `run-2-copilot-claude/`, `run-3-claude-extension/` 은 `_original/` 의 동일한 복사본입니다.
3. [PROMPT.md](PROMPT.md)의 fenced block 안 프롬프트를 세 환경에 **글자 그대로** 붙여넣습니다.
4. 모델은 세 환경 모두 **Claude Sonnet 4.6** 으로 맞춥니다.
5. 토큰 사용량, 총 작업 시간, 읽은 파일 수, 도구 호출 수, 승인 요청 수, 실제 서버 검증 여부를 기록합니다.
6. 각 `run-N-*/RESULT.md` 를 채운 뒤 비교합니다.

같은 모델이어도 작업 속도, 탐색 방식, 수정 위치, 보고 품질이 꽤 다르게 나올 수 있습니다. 이 저장소의 목적은 바로 그 차이를 관찰하는 것입니다.

---

## 비교 환경

| Run | 환경 | 모델 | 핵심 차이 |
|-----|------|------|----------|
| 1 | GitHub Copilot 기본 에이전트 | Claude Sonnet 4.6 | GitHub/Microsoft 시스템 프롬프트 + VS Code 도구 |
| 2 | GitHub Copilot Claude 세션 | Claude Sonnet 4.6 | Copilot UI 안에서 Claude 파트너 에이전트 사용 |
| 3 | Claude VS Code 확장 | Claude Sonnet 4.6 | Anthropic 직접 사용, 전용 탐색/편집/터미널 도구 |

같은 엔진을 서로 다른 차체에 얹는 실험에 가깝습니다.

---

## 실험 과제

Snake 게임은 일부러 11개 모듈로 쪼개져 있습니다.

- 증상은 눈에 잘 보이는 곳에서 나타납니다.
  - 점수 HUD가 안 올라감
  - 화살표 키 동작이 이상함
- 하지만 진짜 원인은 다른 파일에 있습니다.
  - 설정 상수
  - 방향 벡터 정의

즉, 단순히 증상이 보이는 파일만 고치면 겉으로는 동작할 수 있지만, 근본 원인은 남을 수 있습니다. 이 차이가 비교 포인트입니다.

정답은 [BUGS_ANSWER_KEY.md](BUGS_ANSWER_KEY.md)에 들어 있습니다. 단, 이 파일은 spoiler로 감싸져 있으니 직접 실험하기 전에는 열지 않는 것을 권장합니다.

---

## 폴더 구조

```text
copilot-harness-compare/
├── README.md                    # English README
├── README.ko.md                 # 한국어 README
├── LICENSE                      # MIT
├── PROMPT.md                    # 세 환경에 동일하게 붙여넣을 프롬프트
├── RESULTS_TEMPLATE.md          # 결과 기록 템플릿
├── BUGS_ANSWER_KEY.md           # 정답지, spoiler 포함
├── _original/                   # 기준 원본, 수정 금지
│   ├── index.html
│   ├── style.css
│   └── js/
│       ├── config.js
│       ├── direction.js
│       ├── engine.js
│       ├── events.js
│       ├── food.js
│       ├── hud.js
│       ├── input.js
│       ├── loop.js
│       ├── main.js
│       ├── renderer.js
│       └── state.js
├── run-1-copilot-default/       # Run 1 작업 폴더 + RESULT.md
├── run-2-copilot-claude/        # Run 2 작업 폴더 + RESULT.md
└── run-3-claude-extension/      # Run 3 작업 폴더 + RESULT.md
```

---

## 실행 방법

### 1. 정답지 숨기기

실험 중 에이전트가 `BUGS_ANSWER_KEY.md` 또는 `_original/` 을 읽으면 결과가 오염됩니다.

가장 쉬운 방법은 각 run 폴더를 VS Code의 별도 창에서 여는 것입니다.

- Run 1: `run-1-copilot-default/` 폴더만 열기
- Run 2: `run-2-copilot-claude/` 폴더만 열기
- Run 3: `run-3-claude-extension/` 폴더만 열기

이렇게 하면 에이전트의 워크스페이스 컨텍스트가 해당 폴더로 제한됩니다.

### 2. 시작 상태 확인

루트에서 다음 명령을 실행했을 때 `RESULT.md` 외 차이가 없어야 합니다.

```bash
for d in run-1-copilot-default run-2-copilot-claude run-3-claude-extension; do
  diff -rq _original "$d" | grep -v RESULT.md
done
```

### 3. 각 환경에서 동일 프롬프트 실행

1. 해당 `run-N-*` 폴더만 VS Code에서 엽니다.
2. 채팅을 열고 Agent mode를 선택합니다.
3. 승인 정책은 기본값(Default approvals)으로 둡니다. Autopilot 또는 Bypass approvals는 끕니다.
4. 모델은 Claude Sonnet 4.6으로 맞춥니다.
5. [PROMPT.md](PROMPT.md)의 fenced block 안 내용을 그대로 붙여넣습니다.
6. 시작 시각을 기록합니다.
7. 에이전트가 끝날 때까지 관찰합니다. 중간 질문을 하면 짧게 `계속해` 만 답하고 그 사실을 기록합니다.
8. 종료 시각과 토큰 사용량을 기록합니다.
9. `run-N-*/RESULT.md` 를 채웁니다.

### 4. 동작 확인

각 run이 끝난 뒤 해당 폴더에서 서버를 띄웁니다.

```bash
cd run-1-copilot-default
python3 -m http.server 8765
```

브라우저에서 http://localhost:8765/ 를 열고 확인합니다.

- 음식을 먹으면 Score가 올라가는가?
- 왼쪽 화살표를 누르면 왼쪽으로 가는가?
- 오른쪽 화살표를 누르면 오른쪽으로 가는가?

---

## 기록할 지표

각 `RESULT.md` 에 다음을 기록합니다.

- 시작 시각 / 종료 시각 / 총 소요 시간
- Input tokens / Output tokens / Total tokens
- 토큰 수를 확인한 방법
- 읽은 파일 수와 파일 목록
- 터미널 호출 횟수
- 실제 HTTP 서버를 띄워 검증했는지 여부
- 사용자 승인 요청 횟수
- 두 버그를 모두 찾았는지
- 근본 원인을 고쳤는지, 증상만 우회했는지
- 불필요한 리팩터링이나 스타일 변경을 했는지
- 에이전트 최종 보고 원문

토큰 비용을 대략 계산하려면 Sonnet 4.6 기준으로 다음 단가를 사용할 수 있습니다.

- Input: $3 / 1M tokens
- Output: $15 / 1M tokens

---

## 결과 비교 아이디어

세 run이 끝나면 직접 `COMPARISON.md` 를 만들어 다음 항목을 비교해보세요.

- 어떤 환경이 가장 빨랐는가?
- 어떤 환경이 토큰을 가장 적게 썼는가?
- 어떤 환경이 가장 많은 파일을 읽었는가?
- 근본 원인을 정확히 고쳤는가, 증상만 패치했는가?
- 실제 브라우저 검증까지 했는가?
- 중간에 사람에게 얼마나 자주 물었는가?
- 최종 보고가 실무적으로 유용했는가?

---

## 한계

이 실험은 작은 JavaScript 버그 헌팅 과제입니다. VS Code 워크스페이스 인덱싱이 강한 환경에 유리할 수 있습니다. 빌드/테스트 루프, 대규모 리팩터링, 신규 프로젝트 생성 같은 과제에서는 다른 결과가 나올 수 있습니다.

또한 각 도구가 토큰 사용량을 보여주는 방식이 다르기 때문에, 숫자는 완벽히 같은 기준이 아닐 수 있습니다. 반드시 `RESULT.md` 에 확인 방법을 함께 적어주세요.

---

## 라이선스

MIT — [LICENSE](LICENSE)를 참고하세요.
