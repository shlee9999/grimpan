import type Grimpan from './AbstractGrimpan';
import AbstractGrimpanFactory from './AbstractGrimpanFactory';
import ChromeGrimpan from './ChromeGrimpan';
import IEGrimpan from './IEGrimpan';

class ChromeGrimpanFactory extends AbstractGrimpanFactory {
  static override createGrimpan() {
    return ChromeGrimpan.getInstance();
  }
}

class IEGrimpanFactory extends AbstractGrimpanFactory {
  static override createGrimpan() {
    return IEGrimpan.getInstance();
  }
}

//! OCP 위반
function grimapanFactory(type: string) {
  if (type === 'ie') {
    return IEGrimpan.getInstance();
  } else if (type === 'chrome') {
    return ChromeGrimpan.getInstance();
  } else {
    throw new Error('일치하는 type이 없습니다');
  }
}

function main() {
  const grimpan = ChromeGrimpanFactory.createGrimpan();
  grimpan.initialize();
  grimpan.initializeMenu();
}
