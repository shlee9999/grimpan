import type Grimpan from './AbstractGrimpan.js';
import type ChromeGrimpan from './ChromeGrimpan.js';
import type IEGrimpan from './IEGrimpan.js';

export abstract class AbstractGrimpanMenu {
  grimpan: Grimpan;
  protected constructor(grimpan: Grimpan) {
    this.grimpan = grimpan;
  }

  abstract initialize(): void;
  static getInstance(grimpan: Grimpan) {}
}

export class IEGrimpanMenu extends AbstractGrimpanMenu {
  private static instance: IEGrimpanMenu;

  override initialize(): void {}
  static override getInstance(grimpan: IEGrimpan): IEGrimpanMenu {
    if (!this.instance) {
      this.instance = new IEGrimpanMenu(grimpan);
    }
    return this.instance;
  }
}

export class ChromeGrimpanMenu extends AbstractGrimpanMenu {
  private static instance: ChromeGrimpanMenu;

  override initialize(): void {}
  static override getInstance(grimpan: ChromeGrimpan): ChromeGrimpanMenu {
    if (!this.instance) {
      this.instance = new ChromeGrimpanMenu(grimpan);
    }
    return this.instance;
  }
}
