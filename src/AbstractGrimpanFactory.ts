import Grimpan from './AbstractGrimpan';

abstract class AbstractGrimpanFactory {
  //* abstract static은 불가능하다.
  //* 대신, 그냥 static 메서드를 구현한다.
  static createGrimpan() {
    return Grimpan.getInstance();
  }
}

export default AbstractGrimpanFactory;
