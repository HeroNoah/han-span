# @han-span/widths

맑은 고딕 폰트 너비 테이블 데이터 저장소입니다.

이 패키지는 `@han-span/builder`가 측정한 폰트 너비 데이터를 JSON 파일 형태로 저장합니다.

## 파일 구조

- `malgun-gothic-12px.json`: 12px 크기의 문자별 너비 데이터
- `malgun-gothic-14px.json`: 14px 크기의 문자별 너비 데이터
- `index.js`: 데이터 로드 유틸리티 함수

## 사용법

```javascript
const { loadWidthTable } = require('@han-span/widths');

// 12px 크기의 폰트 너비 테이블 로드
const widthTable = loadWidthTable(12);
console.log(widthTable['가']); // '가' 문자의 너비 (px)
```

