import type Grimpan from './AbstractGrimpan.js';
import ChromeGrimpan from './ChromeGrimpan.js';
import { ChromeGrimpanHistory, IEGrimpanHistory } from './GrimpanHistory.js';
import { ChromeGrimpanMenu, IEGrimpanMenu } from './GrimpanMenu.js';
import IEGrimpan from './IEGrimpan.js';

export abstract class AbstractGrimpanFactory {
  //* abstract static은 불가능하다.
  //* 대신, 그냥 static 메서드를 구현한다.
  static createGrimpan() {
    throw new Error('하위 클래스에서 구현하셔야 합니다.');
  }
  static createGrimpanMenu(grimpan: Grimpan, dom: HTMLElement) {
    throw new Error('하위 클래스에서 구현하셔야 합니다.');
  }
  static createGrimpanHistory(grimpan: Grimpan) {
    throw new Error('하위 클래스에서 구현하셔야 합니다.');
  }
}

export class IEGrimpanFactory extends AbstractGrimpanFactory {
  static override createGrimpan() {
    return IEGrimpan.getInstance();
  }
  static override createGrimpanMenu(
    grimpan: IEGrimpan,
    dom: HTMLElement
  ): IEGrimpanMenu {
    return IEGrimpanMenu.getInstance(grimpan, dom);
  }
  static override createGrimpanHistory(grimpan: IEGrimpan): IEGrimpanHistory {
    return IEGrimpanHistory.getInstance(grimpan);
  }
}

export class ChromeGrimpanFactory extends AbstractGrimpanFactory {
  static override createGrimpan() {
    return ChromeGrimpan.getInstance();
  }
  static override createGrimpanMenu(
    grimpan: ChromeGrimpan,
    dom: HTMLElement
  ): ChromeGrimpanMenu {
    return ChromeGrimpanMenu.getInstance(grimpan, dom);
  }
  static override createGrimpanHistory(
    grimpan: ChromeGrimpan
  ): ChromeGrimpanHistory {
    return ChromeGrimpanHistory.getInstance(grimpan);
  }
}
