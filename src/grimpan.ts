class Grimpan {
  private static instance: Grimpan;
  private static canvas: HTMLCanvasElement;
  //* new 연산자 막기
  private constructor(canvas: HTMLElement | null) {
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
      throw new Error('canvas 엘리먼트를 입력하세요');
    }
  }

  initialize() {}
  initializeMenu() {}

  static getInstance(canvas: HTMLElement | null) {
    if (!canvas || !(canvas instanceof HTMLCanvasElement)) {
      throw new Error('canvas 엘리먼트를 입력하세요');
    }
    if (!this.instance || canvas !== this.canvas) {
      this.instance = new Grimpan(canvas);
    }
    this.canvas = canvas;
    return this.instance;
  }
}

export default Grimpan;
