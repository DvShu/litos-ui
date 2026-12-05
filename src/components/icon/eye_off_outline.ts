import BaseIcon from "./base";

export default class EyeOffOutlineIcon extends BaseIcon {
  public static baseName = "eye-off-outline-icon";
  static readonly paths =
    '<path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18M10.3 6.2c.55-.13 1.12-.2 1.7-.2 5.04 0 9 4.19 9 6 0 .77-.72 1.96-1.97 3.07M16.5 16.5A8 8 0 0 1 12 18c-5.04 0-9-4.19-9-6 0-1.1 1.62-3.06 4.11-4.48M9.14 11.1a3 3 0 0 0 3.75 3.75m-.29-5.79a3 3 0 0 1 2.34 2.34"></path>';

  constructor() {
    super();
    this.viewBox = "0 0 24 24";
  }

  renderChildren() {
    return EyeOffOutlineIcon.paths;
  }
}