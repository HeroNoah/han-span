# han-span

한국어 가변폭 폰트(맑은 고딕) 텍스트 너비 예측 라이브러리

서버 측(Node.js 환경)에서 맑은 고딕 폰트를 기준으로 텍스트가 실제로 렌더링되기 전에 정확한 픽셀 너비를 예측할 수 있는 라이브러리입니다. SVG 뱃지 생성 시 레이아웃의 안정성과 일관성을 보장합니다.

## 📦 구조

이 프로젝트는 Lerna와 npm Workspaces를 사용하는 모노레포입니다.

### 패키지 구성

-   **`@han-span/builder`**: Puppeteer를 사용하여 맑은 고딕 폰트의 문자 너비를 측정하는 스크립트
-   **`@han-span/widths`**: 측정된 폰트 너비 테이블 데이터를 저장하는 패키지
-   **`@han-span/calculator`**: 실제 텍스트 너비를 계산하는 코어 로직

## 🚀 시작하기

### 설치

```bash
npm install
```

### 의존성 연결 (Lerna Bootstrap)

```bash
npm run bootstrap
```

### 폰트 너비 데이터 생성

먼저 `@han-span/builder`를 실행하여 폰트 너비 테이블을 생성해야 합니다:

```bash
cd packages/builder
npm install
npm run build
```

이 명령은 12px와 14px 크기의 맑은 고딕 폰트 너비를 측정하고, 결과를 `packages/widths/` 디렉토리에 JSON 파일로 저장합니다.

### 사용법

폰트 너비 테이블이 생성되면 `@han-span/calculator`를 사용할 수 있습니다:

```javascript
const HanSpanCalculator = require("@han-span/calculator");

// 12px 크기의 계산기 생성
const calculator = new HanSpanCalculator(12);

// 텍스트 너비 계산
const width = calculator.calculateTextWidth("한글 텍스트");
console.log(width); // 픽셀 너비 (예: 84.5)
```

## 📁 프로젝트 구조

```
han-span/
├── packages/
│   ├── builder/          # 폰트 너비 측정 스크립트
│   ├── widths/           # 폰트 너비 데이터 저장소
│   └── calculator/       # 텍스트 너비 계산 로직
├── package.json          # 루트 모노레포 설정
└── lerna.json            # Lerna 설정
```

## 📝 스크립트

-   `npm run bootstrap`: Lerna bootstrap 실행 (패키지 간 의존성 연결)
-   `npm run build`: 모든 패키지의 build 스크립트 실행
-   `npm run clean`: 모든 패키지의 node_modules 정리

## 📄 라이선스

MIT
