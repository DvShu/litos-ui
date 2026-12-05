import BaseIcon from "./base";

export default class MobileOutlineIcon extends BaseIcon {
  public static baseName = "mobile-outline-icon";
  static readonly paths =
    '<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="3" width="11" height="18" rx="2.5"></rect><path d="M11 17.5h2"></path></g>';

  constructor() {
    super();
    this.viewBox = "0 0 24 24";
  }

  renderChildren() {
    return MobileOutlineIcon.paths;
  }
}