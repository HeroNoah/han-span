/**
 * @han-span/widths
 * 맑은 고딕 폰트 너비 테이블 데이터 저장소
 */

const fs = require('fs');
const path = require('path');

/**
 * 폰트 크기에 해당하는 너비 테이블을 로드합니다.
 * @param {number} fontSize - 폰트 크기 (px)
 * @returns {Object} 문자별 너비 정보 객체 { "문자": 너비(px) }
 */
function loadWidthTable(fontSize) {
  const filename = `malgun-gothic-${fontSize}px.json`;
  const filePath = path.join(__dirname, filename);
  
  if (!fs.existsSync(filePath)) {
    throw new Error(`폰트 너비 테이블을 찾을 수 없습니다: ${filename}`);
  }
  
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

/**
 * 사용 가능한 폰트 크기 목록을 반환합니다.
 * @returns {number[]} 사용 가능한 폰트 크기 배열
 */
function getAvailableFontSizes() {
  const files = fs.readdirSync(__dirname);
  const sizes = files
    .filter(file => file.startsWith('malgun-gothic-') && file.endsWith('.json'))
    .map(file => {
      const match = file.match(/malgun-gothic-(\d+)px\.json/);
      return match ? parseInt(match[1], 10) : null;
    })
    .filter(size => size !== null)
    .sort((a, b) => a - b);
  
  return sizes;
}

module.exports = {
  loadWidthTable,
  getAvailableFontSizes
};

