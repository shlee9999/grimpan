import type Grimpan from './AbstractGrimpan';
import type ChromeGrimpan from './ChromeGrimpan';
import type IEGrimpan from './IEGrimpan';

export abstract class AbstractGrimpanHistory {
  grimpan: Grimpan;
  protected constructor(grimpan: Grimpan) {
    this.grimpan = grimpan;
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
