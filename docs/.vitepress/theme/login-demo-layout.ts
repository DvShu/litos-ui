export function bindLoginDemoLayout(
  example: HTMLElement | null,
  imageSrc: string,
  signal: AbortSignal,
) {
  const login = example?.querySelector("l-login");
  const options = example?.querySelector("l-radio-group");
  if (!login || !options) return;

  login.setAttribute("image-src", imageSrc);
  options.addEventListener(
    "change",
    (event) => {
      const layout = (event as CustomEvent<{ value: string }>).detail?.value;
      if (layout === "hidden") {
        login.setAttribute("show-image", "false");
      } else if (layout === "left" || layout === "right") {
        login.toggleAttribute("reverse", layout === "left");
        login.removeAttribute("show-image");
      }
    },
    { signal },
  );
}