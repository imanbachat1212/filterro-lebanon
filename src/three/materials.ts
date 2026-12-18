// Materials built in code: glass, water, the light patterns under the glass, flowing pipes.
import * as THREE from 'three'
import { COLORS } from './config'
import type { Quality } from './quality'

// Glass: real refraction (transmission) on strong devices, a clear tinted shell on the rest.
export function glassMaterial(q: Quality, still = false, extra: THREE.MeshPhysicalMaterialParameters = {}) {
  if (q.tier === 'high' && !still) {
    return new THREE.MeshPhysicalMaterial({
      transmission: 1, thickness: 0.35, roughness: 0.03, ior: 1.5, metalness: 0,
      clearcoat: 1, clearcoatRoughness: 0.04, color: '#ffffff',
      attenuationColor: new THREE.Color(COLORS.ice), attenuationDistance: 3,
      envMapIntensity: 1.3, specularIntensity: 1,
      depthWrite: false, // the water and bubbles inside are drawn after the glass, so it must not hide them
      ...extra,
    })
  }
  return new THREE.MeshPhysicalMaterial({
    color: '#e6f3fc', transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0,
    clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6, depthWrite: false,
    side: THREE.DoubleSide, ...extra,
  })
}

const vUv = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`

// Soft moving light under the glass (the classic "water turbulence" pattern, faded at the edge).
export function causticMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(COLORS.sky) }, uStrength: { value: 0.55 } },
    vertexShader: vUv,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uStrength;
      float caustic(vec2 p){
        vec2 i = p; float c = 1.0; float inten = .005;
        for (int n = 0; n < 4; n++) {
          float t = uTime * (1.0 - (3.5 / float(n + 1)));
          i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x));
          c += 1.0 / length(vec2(p.x / (sin(i.x + t) / inten), p.y / (cos(i.y + t) / inten)));
        }
        c /= 4.0; c = 1.17 - pow(c, 1.4);
        return pow(abs(c), 8.0);
      }
      void main(){
        vec2 uv = vUv - 0.5;
        float fall = smoothstep(0.5, 0.08, length(uv * vec2(1.0, 1.6)));
        float k = clamp(caustic(uv * 18.0), 0.0, 1.0);
        gl_FragColor = vec4(uColor * k, 1.0) * fall * uStrength;
      }`,
  })
}

// A soft round shadow on the counter.
// inner (0..1 of the radius): leave a clear disc in the middle, for a shadow round a see-through base.
export function shadowMaterial(color = COLORS.navy, strength = 0.16, inner = 0) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uColor: { value: new THREE.Color(color) }, uStrength: { value: strength }, uInner: { value: inner } },
    vertexShader: vUv,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform vec3 uColor; uniform float uStrength; uniform float uInner;
      void main(){
        float d = length(vUv - 0.5) * 2.0;
        float a = smoothstep(1.0, uInner, d) * (uInner > 0.0 ? smoothstep(uInner - 0.02, uInner + 0.06, d) : 1.0);
        gl_FragColor = vec4(uColor, a * uStrength);
      }`,
  })
}

// The page ground behind the glass, drawn in the scene so the glass has something to bend:
// white at the top to ice at the bottom (the same gradient as .glass-stage in page.css), and a sky glow.
export function backdropMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uRes: { value: new THREE.Vector2(1, 1) },
      uGlow: { value: new THREE.Vector2(0.5, 0.5) },
      uGlowR: { value: 0.3 },
      uTop: { value: new THREE.Color(COLORS.white) },
      uBottom: { value: new THREE.Color(COLORS.ice) },
      uSky: { value: new THREE.Color(COLORS.sky) },
    },
    vertexShader: vUv,
    fragmentShader: /* glsl */ `
      uniform vec2 uRes; uniform vec2 uGlow; uniform float uGlowR; uniform vec3 uTop; uniform vec3 uBottom; uniform vec3 uSky;
      void main(){
        vec2 p = gl_FragCoord.xy / uRes;
        vec3 col = mix(uBottom, uTop, p.y);
        vec2 d = (p - uGlow) * vec2(uRes.x / uRes.y, 1.0);
        float g = smoothstep(uGlowR, 0.0, length(d));
        col = mix(col, uSky, g * 0.22);
        // two soft upright light bands behind the glass, so the refraction has lines to bend
        float bands = smoothstep(0.035, 0.0, abs(d.x + uGlowR * 0.35)) + smoothstep(0.02, 0.0, abs(d.x - uGlowR * 0.3));
        col = mix(col, uTop, bands * g * 0.9);
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
}

// A pipe that fills with flowing water up to uFill (0..1 along its length).
export function flowMaterial(color: string) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uFill: { value: 0 }, uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) }, uBase: { value: new THREE.Color('#5d7fb3') },
    },
    vertexShader: vUv,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform float uFill; uniform float uTime; uniform vec3 uColor; uniform vec3 uBase;
      void main(){
        float filled = smoothstep(uFill + 0.01, uFill - 0.01, vUv.x);
        float dash = 0.5 + 0.5 * sin(vUv.x * 60.0 - uTime * 7.0);
        float rim = 0.6 + 0.4 * sin(vUv.y * 6.2831);
        vec3 water = uColor * (0.85 + 0.5 * dash) * rim + vec3(0.25) * pow(dash, 8.0);
        gl_FragColor = vec4(mix(uBase * rim, water, filled), 1.0);
      }`,
  })
}

// The stream of clean water from the tap.
export function streamMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uOn: { value: 0 }, uColor: { value: new THREE.Color(COLORS.sky) } },
    vertexShader: vUv,
    fragmentShader: /* glsl */ `
      varying vec2 vUv; uniform float uTime; uniform float uOn; uniform vec3 uColor;
      void main(){
        float s = 0.65 + 0.35 * sin(vUv.y * 40.0 + uTime * 14.0);
        float edge = 0.55 + 0.45 * sin(vUv.x * 6.2831);
        float shown = step(1.0 - uOn, vUv.y);
        gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.35 * s), 0.8 * s * edge * shown);
      }`,
  })
}
