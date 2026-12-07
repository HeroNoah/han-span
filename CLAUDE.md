# han-span

맑은 고딕 기준으로 텍스트의 렌더링 픽셀 너비를 서버에서 미리 계산하는 Node.js 라이브러리이다. SVG 뱃지 레이아웃에 쓴다.

## 상태
- 마지막 커밋: 2025-11-04
- 쉬는 중

## 스택
- Node.js 18 이상, Lerna 8, npm workspaces
- 너비 측정 스크립트는 Puppeteer 사용

## 실행
```bash
npm install
npm run bootstrap
npm run build    # lerna run build
npm test         # lerna run test
```

## 구조
- `index.js` `index.d.ts` — 루트 진입점. calculator 를 다시 내보낸다
- `packages/builder/` — 브라우저로 글자별 너비를 측정해 표를 만든다
- `packages/widths/` — 측정된 너비 표(`malgun-gothic-12px.json` `malgun-gothic-14px.json`)
- `packages/calculator/` — 표를 읽어 문자열 너비를 계산한다
