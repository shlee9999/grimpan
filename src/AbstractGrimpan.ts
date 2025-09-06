export default abstract class Grimpan {
  protected constructor(canvas: HTMLElement | null) {
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
      throw new Error('canvas 엘리먼트를 입력하세요');
    }
  }

  abstract initialize(): void;
  abstract initializeMenu(): void;

  static getInstance() {
    // 리스코프 치환 원칙 위반이나, abstract class 단독으로 쓰이지 않으므로 넘어간다.
    throw new Error('하위 클래스에서 구현하셔야 합니다.');
  }
}
