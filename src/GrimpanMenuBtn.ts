//* export하지 않을 것이므로, private을 제거해도 괜찮다.
// GrimpanMenuBtn은 오로지 Director를 통해서만 수정을 할 것이기 때문에 제약 조건을 해제한 것이다.
class GrimpanMenuBtn {
  name: string;
  type: string;
  onClick?: () => void;
  onChange?: () => void;
  active?: boolean;
  value?: string | number;

  constructor(
    name: string,
    type: string,
    onClick?: () => void,
    onChange?: () => void,
    active?: boolean,
    value?: string | number
  ) {
    this.name = name;
    this.type = type;
    if (onClick) this.onClick = onClick;
    if (onChange) this.onChange = onChange;
    if (active) this.active = active;
    if (value) this.value = value;
  }
}

interface GrimpanMenuBtnBuilder {
  setName(name: string): this;
  setValue(value: string | number): this;
  setOnClick(onClick: () => void): this;
  setOnChange(onChange: () => void): this;
  setActive(active: boolean): this;
  setValue(value: string | number): this;
  build(): GrimpanMenuBtn;
}

class ChromeGrimpanMenuBtnBuilder implements GrimpanMenuBtnBuilder {
  btn: GrimpanMenuBtn;

  //* 필수
  constructor(name: string, type: string) {
    this.btn = new GrimpanMenuBtn(name, type);
  }
  setName(name: string) {
    this.btn.name = name;
    return this;
  }
  setValue(value: string | number) {
    this.btn.value = value;
    return this;
  }
  //* 옵셔널
  setOnClick(onClick: () => void) {
    this.btn.onClick = onClick;
    return this; //* 체이닝 가능
  }
  setOnChange(onChange: () => void) {
    this.btn.onChange = onChange;
    return this;
  }
  setActive(active: boolean) {
    this.btn.active = active;
    return this;
  }

  //* 객체가 임시로 생성된 객체인지 아닌지 플래그 역할을 한다. build 메서드를 호출한 것이 완성된 객체임
  // 특히 객체를 잠시 생성해두고, setter를 나중에 호출하여 완성 시키는 경우 유용하다.
  build() {
    return this.btn;
  }
}

class GrimpanMenuBtnDirector {
  static createBackBtn(builder: GrimpanMenuBtnBuilder) {
    const backBtnBuilder = builder
      .setName('뒤로')
      .setValue('back')
      .setOnClick(() => {})
      .setActive(false);
    return backBtnBuilder;
  }

  static createForwardBtn(builder: GrimpanMenuBtnBuilder) {
    const forwardBtnBuilder = builder
      .setName('앞으로')
      .setValue('forward')
      .setOnClick(() => {})
      .setActive(false);
    return forwardBtnBuilder;
  }
}

GrimpanMenuBtnDirector.createBackBtn(
  new ChromeGrimpanMenuBtnBuilder('뒤로', 'back')
);
