export class InputManager {
  constructor(canvas) {
    this.keys = new Set();
    this.pressed = new Set();
    this.yawDelta = 0;
    this.pitchDelta = 0;
    this.dragging = false;

    window.addEventListener("keydown", (event) => {
      if (!this.keys.has(event.code)) this.pressed.add(event.code);
      this.keys.add(event.code);
      if (["Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) {
        event.preventDefault();
      }
    });
    window.addEventListener("keyup", (event) => this.keys.delete(event.code));
    window.addEventListener("blur", () => this.keys.clear());

    canvas.addEventListener("pointerdown", (event) => {
      this.dragging = true;
      canvas.setPointerCapture?.(event.pointerId);
    });
    canvas.addEventListener("pointerup", () => {
      this.dragging = false;
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!this.dragging) return;
      this.yawDelta += event.movementX * 0.003;
      this.pitchDelta -= event.movementY * 0.002;
    });
  }

  down(...codes) {
    return codes.some((code) => this.keys.has(code));
  }

  consume(code) {
    const has = this.pressed.has(code);
    this.pressed.delete(code);
    return has;
  }

  endFrame() {
    this.pressed.clear();
    this.yawDelta *= 0.45;
    this.pitchDelta *= 0.45;
  }
}
