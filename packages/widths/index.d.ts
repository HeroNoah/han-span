/**
 * @han-span/widths
 * TypeScript 타입 정의
 */

/**
 * 폰트 너비 테이블 타입
 * 키: 문자 (문자열)
 * 값: 너비 (픽셀, 숫자)
 */
export type WidthTable = Record<string, number>;

/**
 * 폰트 크기에 해당하는 너비 테이블을 로드합니다.
 * @param fontSize - 폰트 크기 (px)
 * @returns 문자별 너비 정보 객체
 */
export declare function loadWidthTable(fontSize: number): WidthTable;

/**
 * 사용 가능한 폰트 크기 목록을 반환합니다.
 * @returns 사용 가능한 폰트 크기 배열
 */
export declare function getAvailableFontSizes(): number[];

