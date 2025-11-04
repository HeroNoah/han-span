/**
 * @han-span/calculator
 * TypeScript 타입 정의
 */

/**
 * HanSpanCalculator 클래스
 * 맑은 고딕 폰트를 기준으로 텍스트의 픽셀 너비를 계산합니다.
 */
export declare class HanSpanCalculator {
  /**
   * @param fontSize - 폰트 크기 (px). 예: 12, 14
   * @throws 해당 폰트 크기의 너비 테이블이 없을 경우
   */
  constructor(fontSize: number);

  /**
   * 텍스트의 총 너비를 계산합니다.
   * @param text - 너비를 계산할 텍스트
   * @returns 텍스트의 총 너비 (px)
   */
  calculateTextWidth(text: string): number;

  /**
   * 현재 설정된 폰트 크기를 반환합니다.
   * @returns 폰트 크기 (px)
   */
  getFontSize(): number;
}

