import * as THREE from "three";

export function createShip() {
  const ship = new THREE.Group();
  ship.name = "Wayfarer";

  const hullMaterial = new THREE.MeshStandardMaterial({
    color: 0xd9e4ef,
    metalness: 0.72,
    roughness: 0.28,
    emissive: 0x152133,
    emissiveIntensity: 0.3,
    side: THREE.DoubleSide
  });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x121726, metalness: 0.85, roughness: 0.22 });
  const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x7fffe1, blending: THREE.AdditiveBlending });

  const body = new THREE.Mesh(new THREE.ConeGeometry(2.3, 10, 5), hullMaterial);
  body.rotation.x = -Math.PI / 2;
  ship.add(body);

  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), darkMaterial);
  cockpit.scale.set(1, 0.55, 1.7);
  cockpit.position.set(0, 0.75, -1);
  ship.add(cockpit);

  [ -1, 1 ].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.BufferGeometry(), hullMaterial);
    const vertices = new Float32Array([
      0, 0, 1.5,
      side * 6.5, 0, 3.6,
      side * 2.2, 0, -2.8
    ]);
    wing.geometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
    wing.geometry.computeVertexNormals();
    ship.add(wing);

    const engine = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), glowMaterial);
    engine.position.set(side * 2.05, 0, 4.1);
    engine.scale.z = 2.4;
    ship.add(engine);
  });

  const engineLight = new THREE.PointLight(0x62ffe0, 3, 45, 2);
  engineLight.position.z = 4;
  ship.add(engineLight);
  ship.userData.engineLight = engineLight;
  ship.scale.setScalar(0.72);
  return ship;
}

export class FlightController {
  constructor(ship, camera, input) {
    this.ship = ship;
    this.camera = camera;
    this.input = input;
    this.velocity = new THREE.Vector3();
    this.yaw = Math.PI;
    this.pitch = 0;
    this.speed = 0;
    this.verticalSpeed = 0;
    this.boosting = false;
    this.cameraTarget = new THREE.Vector3();
  }

  update(delta, collisionResolver) {
    this.yaw += this.input.yawDelta;
    this.pitch = THREE.MathUtils.clamp(this.pitch + this.input.pitchDelta, -0.72, 0.72);

    const keyboardTurn = (this.input.down("KeyA", "ArrowLeft") ? 1 : 0) - (this.input.down("KeyD", "ArrowRight") ? 1 : 0);
    const turn = THREE.MathUtils.clamp(keyboardTurn - this.input.moveX, -1, 1);
    this.yaw += turn * delta * 0.92;

    const keyboardForward = (this.input.down("KeyW", "ArrowUp") ? 1 : 0) - (this.input.down("KeyS", "ArrowDown") ? 1 : 0);
    const forwardInput = THREE.MathUtils.clamp(keyboardForward + this.input.moveY, -1, 1);
    const verticalInput = (this.input.down("Space") ? 1 : 0) - (this.input.down("ControlLeft", "ControlRight") ? 1 : 0);
    this.boosting = this.input.down("ShiftLeft", "ShiftRight") && forwardInput > 0;
    const maxSpeed = this.boosting ? 2800 : 900;
    const targetSpeed = forwardInput * maxSpeed;
    this.speed = THREE.MathUtils.damp(this.speed, targetSpeed, forwardInput ? 2.2 : 1.35, delta);
    const targetVerticalSpeed = verticalInput * (this.boosting ? 1200 : 620);
    this.verticalSpeed = THREE.MathUtils.damp(this.verticalSpeed, targetVerticalSpeed, 4.2, delta);

    const forward = new THREE.Vector3(Math.sin(this.yaw), Math.sin(this.pitch), Math.cos(this.yaw)).normalize();
    this.velocity.copy(forward).multiplyScalar(this.speed);
    this.velocity.y += this.verticalSpeed;
    this.ship.position.addScaledVector(this.velocity, delta);
    this.lastCollision = collisionResolver?.(this.ship.position, this.velocity) || null;
    if (this.lastCollision) this.speed *= -0.16;
    this.ship.rotation.set(-this.pitch * 0.55, this.yaw, turn * 0.25, "YXZ");

    const cameraOffset = forward.clone().multiplyScalar(-72).add(new THREE.Vector3(0, 24, 0));
    const desiredCamera = this.ship.position.clone().add(cameraOffset);
    this.camera.position.lerp(desiredCamera, 1 - Math.exp(-delta * 4.2));
    this.cameraTarget.copy(this.ship.position).addScaledVector(forward, 110);
    this.camera.lookAt(this.cameraTarget);
    this.camera.fov = THREE.MathUtils.damp(this.camera.fov, this.boosting ? 69 : 58, 4, delta);
    this.camera.updateProjectionMatrix();
    this.ship.userData.engineLight.intensity = this.boosting ? 8 : Math.abs(this.speed) > 5 ? 4 : 2;
  }
}
