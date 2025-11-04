/**
 * @han-span/calculator
 * 맑은 고딕 폰트 기준 텍스트 너비 계산 라이브러리
 */

const { loadWidthTable } = require('@log-er/han-span-widths');

/**
 * HanSpanCalculator 클래스
 * 맑은 고딕 폰트를 기준으로 텍스트의 픽셀 너비를 계산합니다.
 */
class HanSpanCalculator {
  /**
   * @param {number} fontSize - 폰트 크기 (px). 예: 12, 14
   * @throws {Error} 해당 폰트 크기의 너비 테이블이 없을 경우
   */
  constructor(fontSize) {
    if (!fontSize || typeof fontSize !== 'number' || fontSize <= 0) {
      throw new Error('유효한 폰트 크기(px)를 입력해주세요.');
    }
    
    this.fontSize = fontSize;
    this.widthTable = loadWidthTable(fontSize);
    
    // Fallback용 공백 문자 너비를 미리 계산
    this.fallbackWidth = this.widthTable[' '] || 0;
    
    if (this.fallbackWidth === 0) {
      console.warn('경고: 공백 문자의 너비를 찾을 수 없어 Fallback 처리가 제대로 작동하지 않을 수 있습니다.');
    }
  }

  /**
   * 텍스트의 총 너비를 계산합니다.
   * @param {string} text - 너비를 계산할 텍스트
   * @returns {number} 텍스트의 총 너비 (px)
   */
  calculateTextWidth(text) {
    if (typeof text !== 'string') {
      throw new Error('텍스트는 문자열이어야 합니다.');
    }

    let totalWidth = 0;

    // 한 글자씩 순회하며 너비 합산
    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const charWidth = this.widthTable[char];

      if (charWidth !== undefined) {
        // 테이블에 있는 문자는 해당 너비 사용
        totalWidth += charWidth;
      } else {
        // 테이블에 없는 문자는 Fallback 처리 (공백 너비 사용)
        totalWidth += this.fallbackWidth;
      }
    }

    return totalWidth;
  }

  /**
   * 현재 설정된 폰트 크기를 반환합니다.
   * @returns {number} 폰트 크기 (px)
   */
  getFontSize() {
    return this.fontSize;
  }
}

module.exports = HanSpanCalculator;

