import type { GrimpanMenu } from './GrimpanMenu.js';

interface Btn {
  name: string;
  type: string;
  onClick: () => void;
  active: boolean;
}

abstract class GrimpanMenuElementBuilder {
  btn!: GrimpanMenuElement;
  constructor() {}
  //* 장점1) 객체가 임시로 생성된 객체인지 아닌지 플래그를 줄 수 있다. build 메서드를 호출한 것이 완성된 객체임
  //* 장점2) 필수와 옵셔널을 명시적으로 구분할 수 있다. 필수는 constructor, 옵셔널은 setter
  build() {
    return this.btn;
  }
}
abstract class GrimpanMenuElement {
  menu: GrimpanMenu;
  name: string;

  protected constructor(menu: GrimpanMenu, name: string) {
    this.menu = menu;
    this.name = name;
  }

  abstract draw(): void;
}
export class GrimpanMenuInput extends GrimpanMenuElement {
  private onChange?: () => void;
  private value?: string | number;

  private constructor(
    menu: GrimpanMenu,
    name: string,
    onChange?: () => void,
    value?: string | number
  ) {
    super(menu, name);
    if (onChange) this.onChange = onChange;
    if (value) this.value = value;
  }
  override draw(): void {
    const input = document.createElement('input');
    input.type = 'color'; //! 임시
    input.title = this.name;
    if (this.onChange) {
      input.addEventListener('change', this.onChange.bind(this));
    }
    this.menu.dom.append(input);
  }

  static Builder = class GrimpanMenuInputBuilder extends GrimpanMenuElementBuilder {
    override btn: GrimpanMenuInput;
    constructor(menu: GrimpanMenu, name: string) {
      super();
      this.btn = new GrimpanMenuInput(menu, name);
    }

    setOnChange(onChange: () => void) {
      this.btn.onChange = onChange;
      return this;
    }

    setValue(value: string | number) {
      this.btn.value = value;
      return this;
    }
  };
}
export class GrimpanMenuBtn extends GrimpanMenuElement {
  private active?: boolean;
  private onClick?: () => void;
  constructor(
    menu: GrimpanMenu,
    name: string,
    onClick?: () => void,
    active?: boolean
  ) {
    super(menu, name);
    if (onClick) this.onClick = onClick;
    if (active) this.active = active;
  }

  draw() {
    const btn = document.createElement('button');
    btn.textContent = this.name;
    if (this.onClick) {
      btn.addEventListener('click', this.onClick.bind(this));
    }
    this.menu.dom.append(btn);
  }

  static Builder = class GrimpanMenuBtnBuilder extends GrimpanMenuElementBuilder {
    override btn: GrimpanMenuBtn;
    constructor(menu: GrimpanMenu, name: string) {
      super();
      this.btn = new GrimpanMenuBtn(menu, name);
    }

    //* 옵셔널
    setOnClick(onClick: () => void) {
      this.btn.onClick = onClick;
      return this; //* 체이닝 가능
    }

    setActive(active: boolean) {
      this.btn.active = active;
      return this;
    }
  };
}
