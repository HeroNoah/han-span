/**
 * @han-span/builder
 * 맑은 고딕 폰트 너비 측정 스크립트
 * Puppeteer를 사용하여 브라우저에서 실제 렌더링 너비를 측정합니다.
 */

const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

/**
 * 측정할 문자 세트를 생성합니다.
 * @returns {string[]} 측정할 문자 배열
 */
function generateCharacterSet() {
  const characters = [];

  // ASCII 문자: 영문 대소문자, 숫자
  for (let i = 32; i <= 126; i++) {
    characters.push(String.fromCharCode(i));
  }

  // 한글 문자: 가나다라마바사... (초성, 중성, 종성 조합)
  // 유니코드 범위: U+AC00 (가) ~ U+D7A3 (힣)
  // 최소 1,000개 이상을 위해 일부 선택적 생성
  const hangulStart = 0xAC00; // '가'
  const hangulEnd = 0xD7A3;   // '힣'
  
  // 한글 문자를 체계적으로 샘플링 (약 1,000개 이상)
  // 초성 19개 × 중성 21개 × 종성 28개 = 약 11,172개 가능
  // 효율적으로 샘플링하기 위해 일정 간격으로 선택
  const sampleStep = Math.floor((hangulEnd - hangulStart) / 1000);
  
  for (let code = hangulStart; code <= hangulEnd; code += sampleStep) {
    characters.push(String.fromCharCode(code));
  }
  
  // 추가로 자주 사용되는 한글 문자들 명시적으로 추가
  const commonHangul = [
    '가', '나', '다', '라', '마', '바', '사', '아', '자', '차', '카', '타', '파', '하',
    '각', '간', '갈', '감', '갑', '강', '개', '거', '건', '걸', '검', '겁', '게', '겨',
    '흙', '힘', '힐', '힌', '힘', '힙', '힛', '힜',
    '한', '글', '문', '자', '폰', '트', '너', '비', '측', '정'
  ];
  
  commonHangul.forEach(char => {
    if (!characters.includes(char)) {
      characters.push(char);
    }
  });

  // 주요 특수문자 및 유니코드 문자
  const specialChars = [
    '！', '？', '。', '，', '：', '；', '「', '」', '『', '』',
    '（', '）', '【', '】', '〔', '〕', '〈', '〉', '《', '》',
    '…', '–', '—', '€', '£', '¥', '§', '©', '®', '™',
    '°', '²', '³', '½', '¼', '¾', '×', '÷', '±', '≈'
  ];
  
  specialChars.forEach(char => {
    if (!characters.includes(char)) {
      characters.push(char);
    }
  });

  // 중복 제거 및 정렬
  return [...new Set(characters)].sort();
}

/**
 * 브라우저에서 문자 너비를 측정합니다.
 * @param {puppeteer.Page} page - Puppeteer 페이지 객체
 * @param {string} character - 측정할 문자
 * @param {number} fontSize - 폰트 크기 (px)
 * @returns {Promise<number>} 문자 너비 (px)
 */
async function measureCharacterWidth(page, character, fontSize) {
  const width = await page.evaluate((char, size) => {
    // 임시 span 요소 생성
    const span = document.createElement('span');
    span.style.fontFamily = 'Malgun Gothic, 맑은 고딕, sans-serif';
    span.style.fontSize = `${size}px`;
    span.style.visibility = 'hidden';
    span.style.position = 'absolute';
    span.style.whiteSpace = 'pre';
    span.style.fontWeight = 'normal';
    span.style.fontStyle = 'normal';
    span.textContent = char;
    
    document.body.appendChild(span);
    const measuredWidth = span.offsetWidth;
    document.body.removeChild(span);
    
    return measuredWidth;
  }, character, fontSize);

  return width;
}

/**
 * 폰트 너비 테이블을 생성합니다.
 * @param {number} fontSize - 폰트 크기 (px)
 * @returns {Promise<Object>} 문자별 너비 정보 객체 { "문자": 너비(px) }
 */
async function buildWidthTable(fontSize) {
  console.log(`\n📏 폰트 크기 ${fontSize}px 측정을 시작합니다...`);
  
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // HTML 페이지 설정 (맑은 고딕 폰트가 로드되도록)
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body {
          font-family: "Malgun Gothic", "맑은 고딕", sans-serif;
        }
      </style>
    </head>
    <body></body>
    </html>
  `);

  const characters = generateCharacterSet();
  console.log(`📝 측정할 문자 개수: ${characters.length}개`);

  const widthTable = {};
  let measuredCount = 0;

  for (const char of characters) {
    const width = await measureCharacterWidth(page, char, fontSize);
    widthTable[char] = width;
    measuredCount++;

    // 진행 상황 표시 (100개마다)
    if (measuredCount % 100 === 0) {
      console.log(`  진행 중: ${measuredCount}/${characters.length} (${((measuredCount / characters.length) * 100).toFixed(1)}%)`);
    }
  }

  await browser.close();
  console.log(`✅ 측정 완료: ${measuredCount}개 문자`);

  return widthTable;
}

/**
 * 메인 실행 함수
 */
async function main() {
  const fontSizes = process.argv[2] 
    ? [parseInt(process.argv[2], 10)]  // 명령줄 인수로 특정 크기만 측정
    : [12, 14];  // 기본값: 12px, 14px

  console.log('🚀 맑은 고딕 폰트 너비 측정을 시작합니다...');
  console.log(`📐 측정할 폰트 크기: ${fontSizes.join('px, ')}px`);

  // widths 패키지 디렉토리 경로
  const widthsDir = path.join(__dirname, '../widths');

  // widths 디렉토리가 없으면 생성
  if (!fs.existsSync(widthsDir)) {
    fs.mkdirSync(widthsDir, { recursive: true });
  }

  for (const fontSize of fontSizes) {
    try {
      const widthTable = await buildWidthTable(fontSize);
      
      // JSON 파일로 저장
      const filename = `malgun-gothic-${fontSize}px.json`;
      const filePath = path.join(widthsDir, filename);
      
      fs.writeFileSync(
        filePath,
        JSON.stringify(widthTable, null, 2),
        'utf-8'
      );

      console.log(`💾 저장 완료: ${filePath}`);
      console.log(`   문자 개수: ${Object.keys(widthTable).length}개`);
    } catch (error) {
      console.error(`❌ 오류 발생 (${fontSize}px):`, error.message);
      process.exit(1);
    }
  }

  console.log('\n✨ 모든 측정 작업이 완료되었습니다!');
}

// 스크립트 실행
if (require.main === module) {
  main().catch(error => {
    console.error('❌ 치명적 오류:', error);
    process.exit(1);
  });
}

module.exports = {
  buildWidthTable,
  generateCharacterSet,
  measureCharacterWidth
};

