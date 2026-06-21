export class InputManager {
  constructor(canvas) {
    this.keys = new Set();
    this.pressed = new Set();
    this.yawDelta = 0;
    this.pitchDelta = 0;
    this.dragging = false;
    this.lookPointerId = null;
    this.pointerX = 0;
    this.pointerY = 0;
    this.moveX = 0;
    this.moveY = 0;
    this.virtualKeys = new Set();
    this.joystickPointerId = null;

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
      if (event.pointerType !== "mouse" && event.clientX < window.innerWidth * 0.42) return;
      this.dragging = true;
      this.lookPointerId = event.pointerId;
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
      if (event.pointerType !== "mouse") event.preventDefault();
    });
    canvas.addEventListener("pointerup", (event) => {
      if (event.pointerId !== this.lookPointerId) return;
      this.dragging = false;
      this.lookPointerId = null;
    });
    canvas.addEventListener("pointercancel", (event) => {
      if (event.pointerId !== this.lookPointerId) return;
      this.dragging = false;
      this.lookPointerId = null;
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!this.dragging || event.pointerId !== this.lookPointerId) return;
      const deltaX = event.clientX - this.pointerX;
      const deltaY = event.clientY - this.pointerY;
      this.pointerX = event.clientX;
      this.pointerY = event.clientY;
      // Dragging right should turn the nose and camera to the right.
      this.yawDelta -= deltaX * 0.003;
      this.pitchDelta -= deltaY * 0.002;
      if (event.pointerType !== "mouse") event.preventDefault();
    }, { passive: false });

    this.bindMobileControls();
  }

  down(...codes) {
    return codes.some((code) => this.keys.has(code) || this.virtualKeys.has(code));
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

  bindMobileControls() {
    const joystick = document.querySelector("#mobile-joystick");
    const knob = document.querySelector("#mobile-joystick-knob");
    if (!joystick || !knob) return;

    const updateJoystick = (event) => {
      const bounds = joystick.getBoundingClientRect();
      const maxDistance = bounds.width * 0.31;
      let dx = event.clientX - (bounds.left + bounds.width / 2);
      let dy = event.clientY - (bounds.top + bounds.height / 2);
      const distance = Math.hypot(dx, dy);
      if (distance > maxDistance) {
        dx = dx / distance * maxDistance;
        dy = dy / distance * maxDistance;
      }
      this.moveX = dx / maxDistance;
      this.moveY = -dy / maxDistance;
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
    };

    const releaseJoystick = (event) => {
      if (event.pointerId !== this.joystickPointerId) return;
      this.joystickPointerId = null;
      this.moveX = 0;
      this.moveY = 0;
      knob.style.transform = "translate(0, 0)";
    };

    joystick.addEventListener("pointerdown", (event) => {
      this.joystickPointerId = event.pointerId;
      joystick.setPointerCapture?.(event.pointerId);
      updateJoystick(event);
      event.preventDefault();
    });
    joystick.addEventListener("pointermove", (event) => {
      if (event.pointerId !== this.joystickPointerId) return;
      updateJoystick(event);
      event.preventDefault();
    }, { passive: false });
    joystick.addEventListener("pointerup", releaseJoystick);
    joystick.addEventListener("pointercancel", releaseJoystick);

    document.querySelectorAll("[data-input-code]").forEach((button) => {
      const press = (event) => {
        const code = button.dataset.inputCode;
        if (!code) return;
        if (!this.virtualKeys.has(code)) this.pressed.add(code);
        this.virtualKeys.add(code);
        button.classList.add("pressed");
        button.setPointerCapture?.(event.pointerId);
        event.preventDefault();
      };
      const release = (event) => {
        const code = button.dataset.inputCode;
        if (code) this.virtualKeys.delete(code);
        button.classList.remove("pressed");
        event.preventDefault();
      };
      button.addEventListener("pointerdown", press);
      button.addEventListener("pointerup", release);
      button.addEventListener("pointercancel", release);
      button.addEventListener("lostpointercapture", release);
    });
  }
}
