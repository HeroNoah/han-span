# @han-span/builder

맑은 고딕 폰트 너비 측정 스크립트입니다.

Puppeteer를 사용하여 브라우저에서 실제로 맑은 고딕 폰트의 문자 너비를 측정하고, 그 결과를 `@han-span/widths` 패키지의 JSON 파일로 저장합니다.

## 설치

```bash
npm install
```

## 사용법

### 기본 실행 (12px, 14px 모두 측정)

```bash
npm run build
```

또는

```bash
node index.js
```

### 특정 폰트 크기만 측정

```bash
# 12px만 측정
npm run build:12
# 또는
node index.js 12

# 14px만 측정
npm run build:14
# 또는
node index.js 14
```

## 측정 대상

- **ASCII 문자**: 영문 대소문자, 숫자 (32~126)
- **한글 문자**: 약 1,000개 이상의 한글 문자 (가나다라... 등)
- **특수문자**: 주요 특수문자 및 유니코드 문자

## 출력

측정 결과는 `../widths/` 디렉토리에 다음 형식으로 저장됩니다:

- `malgun-gothic-12px.json`
- `malgun-gothic-14px.json`

각 JSON 파일의 형식:

```json
{
  " ": 3.5,
  "!": 3.2,
  "가": 12.0,
  "나": 11.8,
  ...
}
```

## 주의사항

- 이 스크립트는 실제 브라우저(Puppeteer)를 사용하므로 실행 시간이 오래 걸릴 수 있습니다.
- 맑은 고딕 폰트가 시스템에 설치되어 있어야 정확한 측정이 가능합니다.
- Windows 환경에서 가장 정확한 측정 결과를 얻을 수 있습니다 (맑은 고딕이 기본 폰트).

