import BaseIcon from "./base";

export default class MailOutlineIcon extends BaseIcon {
  public static baseName = "mail-outline-icon";
  static readonly paths =
    '<g fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2.5"></rect><path d="m4.2 7.2 6.7 4.9a1.9 1.9 0 0 0 2.2 0l6.7-4.9"></path></g>';

  constructor() {
    super();
    this.viewBox = "0 0 24 24";
  }

  renderChildren() {
    return MailOutlineIcon.paths;
  }
}