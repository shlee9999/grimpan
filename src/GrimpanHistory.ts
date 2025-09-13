import type Grimpan from './AbstractGrimpan.js';
import type ChromeGrimpan from './ChromeGrimpan.js';
import type IEGrimpan from './IEGrimpan.js';

interface Clonable {
  clone(): Clonable;
}

class HistoryStack extends Array implements Clonable {
  //* clone은 클래스별로 난이도가 엄청나게 다르다.
  clone() {
    return this.slice() as HistoryStack;
  }
}
export abstract class AbstractGrimpanHistory {
  grimpan: Grimpan;
  stack: HistoryStack;

  getStack() {
    return this.stack.clone();
  }
  protected constructor(grimpan: Grimpan) {
    this.grimpan = grimpan;
    this.stack = new HistoryStack();
  }

  setStack(stack: HistoryStack) {
    this.stack = stack.clone();
  }
  abstract initialize(): void;
  static getInstance(grimpan: Grimpan) {}
}

export class IEGrimpanHistory extends AbstractGrimpanHistory {
  private static instance: IEGrimpanHistory;
  override initialize(): void {}
  static override getInstance(grimpan: IEGrimpan): IEGrimpanHistory {
    if (!this.instance) this.instance = new IEGrimpanHistory(grimpan);
    return this.instance;
  }
}

export class ChromeGrimpanHistory extends AbstractGrimpanHistory {
  private static instance: ChromeGrimpanHistory;
  override initialize(): void {}
  static override getInstance(grimpan: ChromeGrimpan): ChromeGrimpanHistory {
    if (!this.instance) this.instance = new ChromeGrimpanHistory(grimpan);
    return this.instance;
  }
}
