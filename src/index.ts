//* interface는 항상 public
interface Obj {
  name: string;
  getName(): string;
}
function main(obj: Obj) {}
const obj = {
  name: 'hello',
  xyz: 'abc',
  getName() {
    return this.name;
  },
};
main(obj); //* Duck Typing

//* private 속성을 사용하고 싶을 때
abstract class AC {
  private name: string;
  public hello: string;

  constructor(name: string, hello: string) {
    this.name = name;
    this.hello = hello;
  }
}

abstract class AC2 {
  constructor(private name: string, public hello: string) {}
}

const ac: AC = {
  name: 'name',
  hello: 'hello',
};

const ac2: AC2 = {
  hello: 'hello',
};

//* class에서 상속 시 추상 클래스는 extends를 써야하며, 다중 상속 불가
//* class에서 상속 시 인터페이스는 implements를 써야하며, 다중 상속 가능 + 메서드를 반드시 구현해야 함
// 클래스에서 다중 상속을 위해서는, 중간 다리용 클래스를 만들어 한 클래스를 extends 한 후, 이 클래스를 다시 extends하는 방법이 있다.

//* TS는 구조적 타이핑(structural typing)을 따른다. (모양만 같으면 된다)
//* 자바같은 언어는 명목적 타이핑(nominal typing)을 따른다.

// 객체 리터럴에서는 잉여 속성 검사를 하지만, 변수는 잉여 속성 검사를 안한다..
