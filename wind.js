// Shared GPU wind: layered travelling waves + gusts, plus a soft push away from the mouse.
import * as THREE from 'three'

export const windUniforms = {
  uTime: { value: 0 },
  uPointer: { value: new THREE.Vector3(0, -100, 0) },
  uPointerOn: { value: 0 },
  uWindStrength: { value: 0.34 },
}

export const windGLSL = /* glsl */ `
  uniform float uTime, uPointerOn, uWindStrength;
  uniform vec3 uPointer;
  float gustAt(vec2 p, float t) {
    return 0.82 + 0.12 * sin(t * 0.11 + p.x * 0.013) + 0.10 * pow(max(0.5 + 0.5 * sin(t * 0.19 - p.x * 0.025 - p.y * 0.018), 0.0), 6.0);
  }
  // horizontal displacement for a point at height k (0 root .. 1 tip) of a plant rooted at p
  vec2 windAt(vec2 p, float k, float flex, float t) {
    float g = gustAt(p, t) * uWindStrength;
    float w = sin(t * 0.42 + p.x * 0.16 + p.y * 0.11) * 0.48 + sin(t * 0.68 + p.x * 0.32 - p.y * 0.22) * 0.12 + sin(t * 0.24 - p.y * 0.08) * 0.28;
    vec2 d = vec2(0.85, 0.35) * (w * 0.42 + 0.38) * g + vec2(-0.3, 0.8) * sin(t * 0.48 + p.x * 0.55) * 0.06;
    return d * flex * k * k;
  }
  vec2 pointerPush(vec2 p, float k, float flex) {
    vec2 dv = p - uPointer.xz;
    float d = length(dv);
    float f = uPointerOn * smoothstep(2.6, 0.0, d);
    return (d > 1e-3 ? dv / d : vec2(0.0)) * f * 0.55 * k * k * flex;
  }
`
