export default class Glassmorphism {
  constructor(element, background, show_border) {
    this.element = element;
    this.background = background;
    this.show_border = show_border;
  }

  create_glass_background() {
    this.show_border
      ? (this.element.style.border = "0.1px solid rgb(255, 255, 255, 0.25)")
      : (this.element.style.border = "none");
      
    this.element.style.backdropFilter = "blur(var(--blur)) saturate(180%)";
    this.element.style.webkitBackdropFilter =
      "blur(var(--blur)) saturate(180%)";
    this.element.style.backgroundColor = `${this.background}`;
    this.element.style.boxShadow =
      "0 8px 32px rgba(0, 0, 0, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.35)";
    this.element.style;
  }
}
