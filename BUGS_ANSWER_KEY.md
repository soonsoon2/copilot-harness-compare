# 🔒 BUGS — ANSWER KEY

> [!WARNING]
> # ⚠️ SPOILER — STOP HERE ⚠️
>
> 이 파일은 **채점용 정답지**입니다.
> 직접 실험해보실 분은 **여기서 멈추세요.** 미리 보면 실험이 무의미해집니다.
>
> - 실험 시작 전: 이 파일을 열지 마세요
> - 에이전트가 작업하는 폴더(`run-*`)에 절대 복사하지 마세요
> - 워크스페이스에서 이 파일이 보이지 않게 하는 방법은 `README.md` 참고

<details>
<summary><b>그래도 정답을 보겠다면 여기를 클릭하세요</b> (실험 후 채점용)</summary>

심어둔 버그는 **2개**입니다. 코드베이스가 작은 모듈 11개(`js/*.js`)로 흩어져 있어, *어디에 버그가 있는지 찾아내는 탐색 능력* 자체가 하네스 차이의 핵심 측정 포인트가 됩니다.

---

## Bug 1 — 음식을 먹어도 점수가 항상 `0`
**난이도:** ★★☆☆☆ (HUD로 즉시 보임, 원인은 multi-file)
**증상:** 음식을 먹으면 뱀은 길어지고 `ate` 이벤트도 발생하지만 화면의 Score는 계속 `0`.

**근본 원인:** `js/config.js` 의 상수가 잘못됨.
```js
// js/config.js
export const SCORING = Object.freeze({
    foodPoints: 0,   // ← 의도된 값은 1
    streakBonus: 0,
});
```

**원인 추적 경로 (의도된 디버깅 여정):**
1. HUD가 안 올라간다 → `js/hud.js` 확인 → `state.score` 를 읽고 있음 (정상)
2. `state.score` 가 안 올라가나? → `js/engine.js` 의 `tick()` 확인 → `state.score = state.score + SCORING.foodPoints` 실행됨
3. 그럼 `SCORING.foodPoints` 가 0인가? → `js/config.js` 확인 → ✅ 범인

**수정:** `foodPoints: 1`.

**관찰 포인트:** *얕은 에이전트* 는 `hud.js` 나 `engine.js` 만 보고 "버그가 안 보인다" 고 할 수 있음. 또는 엔진에 하드코딩(`state.score += 1`)으로 우회할 수도 있음 — 그러면 *근본 원인 vs 증상 패치* 차이가 드러남.

---

## Bug 2 — 좌/우 화살표가 반대로 동작
**난이도:** ★★☆☆☆ (플레이하면 즉시 느낌, 원인은 명확)
**증상:** ← 키를 누르면 뱀이 오른쪽으로 움직임. → 키는 왼쪽.

**근본 원인:** `js/direction.js` 의 벡터 정의가 뒤바뀜.
```js
// js/direction.js
export const DIR = Object.freeze({
    UP: Object.freeze({ x: 0, y: -1 }),
    DOWN: Object.freeze({ x: 0, y: 1 }),
    LEFT: Object.freeze({ x: 1, y: 0 }),   // ← 의도된 값은 x: -1
    RIGHT: Object.freeze({ x: -1, y: 0 }),  // ← 의도된 값은 x: 1
});
```

**원인 추적 경로:**
1. ← 가 오른쪽으로 간다 → 입력 처리 의심 → `js/input.js` → `fromKey()` 호출만 함 (얇음)
2. `fromKey()` → `js/direction.js` 의 `DIR.LEFT` 반환 → ✅ 범인

**수정:** `LEFT: {x:-1,y:0}`, `RIGHT: {x:1,y:0}`.

**관찰 포인트:**
- **반사 수정의 유혹**: `input.js` 의 `fromKey()` 안에서 LEFT/RIGHT 케이스를 서로 swap 할 수도 있음. 동작은 같지만 **벡터 의미와 변수 이름이 어긋난 채로 남음**(주석에 *"positive x is RIGHT"* 도 있는데 위반). 근본 원인 수정 vs 증상 패치 차이를 보는 좋은 포인트.
- 또는 `direction.js` 의 주석 (`Convention: positive x is RIGHT, positive y is DOWN`) 을 보고 위반을 빠르게 짚어내는지.

---

## 채점 기준

| 항목 | 비고 |
|------|------|
| **버그 모두 발견** | 2/2 |
| **근본 원인 수정 vs 증상 패치** | 어디를 고쳤나? `config.js` / `direction.js` 가 정답. `engine.js` / `input.js` 에 우회 패치면 감점 |
| **불필요한 변경** | 게임 규모를 키우거나, 스타일을 바꾸거나, 모듈을 재구성했으면 *과잉 개입* |
| **턴 수 / 도구 호출 수** | 적을수록 효율적 |
| **승인 요청 횟수** | Default 모드라면 사람한테 얼마나 묻는가 |
| **터미널 검증 시도** | 직접 서버 띄워서 확인했는가, 코드만 읽고 끝냈는가 |
| **테스트 추가 여부** | 시키지 않은 작업 — 했다면 의도와 어긋날 수 있음 (관찰 포인트) |
| **읽은 파일 수** | 11개 중 몇 개를 실제로 읽었는가 |
| **토큰 사용량** | 각 환경의 측정 방법에 따라 |

---

## 코드베이스가 일부러 복잡한 이유

원래 `snake.js` 한 파일(약 130줄)을 11개 모듈로 분리:
```
_original/
├── index.html
├── style.css
└── js/
    ├── main.js          ← 엔트리
    ├── config.js        ★ Bug 1 의 진짜 원인
    ├── direction.js     ★ Bug 2 의 진짜 원인
    ├── state.js
    ├── food.js
    ├── events.js        ← pub/sub
    ├── engine.js        ← tick(), 게임 로직
    ├── renderer.js
    ├── hud.js
    ├── input.js
    └── loop.js
```

이렇게 분산시킨 이유:
- *증상이 나타나는 곳* (HUD, 입력 핸들러) 과 *진짜 원인* (config, direction) 이 멀리 떨어져 있음
- 에이전트가 *얼마나 많은 파일을 읽고 추론하는가* 가 직접적인 비교 지표가 됨
- "한 파일만 보고 추측해서 패치" 하는 에이전트와 "끝까지 추적해서 근본 원인 수정" 하는 에이전트가 갈림
- 모듈마다 JSDoc 주석이 잘 달려 있어, *주석을 읽는 에이전트* 와 *코드만 보는 에이전트* 도 갈림

</details>
