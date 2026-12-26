/**
 * Proyecto Personalizador 3D de Remeras — Estado, Contraste WCAG e Interpolación Frame-Independent.
 * Refactorización pura de `threejs` (sin assets binarios `.glb` pesados).
 */

const HEX_COLOR_RE = /^#([0-9a-fA-F]{6})$/;

export function parseHexColor(hex) {
  if (typeof hex !== 'string' || !HEX_COLOR_RE.test(hex)) {
    throw new TypeError(`Color hexadecimal inválido: "${hex}". Formato esperado: #RRGGBB`);
  }
  const value = hex.slice(1);
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

// Calcula luminancia relativa (WCAG 2.x) para elegir contraste de texto/UI sobre el color de la prenda
export function getContrastingTextColor(hexColor) {
  const { r, g, b } = parseHexColor(hexColor);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 128 ? '#000000' : '#FFFFFF';
}

// Damping exponencial independiente del framerate (reemplazo correcto de `lerp(a, b, 0.1)`)
export function damp(current, target, lambda, deltaSeconds) {
  const factor = 1 - Math.exp(-lambda * Math.max(0, deltaSeconds));
  return current + (target - current) * factor;
}

export class ShirtCustomizerState {
  #state = {
    color: '#EFBD48',
    isLogoTexture: true,
    isFullTexture: false,
    logoDecal: 'default-logo.svg',
    fullDecal: 'default-pattern.svg',
  };

  get snapshot() {
    return { ...this.#state };
  }

  setColor(hexColor) {
    parseHexColor(hexColor);
    this.#state.color = hexColor.toUpperCase();
    return this.snapshot;
  }

  toggleDecal(type) {
    if (type === 'logo') {
      this.#state.isLogoTexture = !this.#state.isLogoTexture;
    } else if (type === 'full') {
      this.#state.isFullTexture = !this.#state.isFullTexture;
    } else {
      throw new TypeError('type debe ser "logo" o "full".');
    }
    return this.snapshot;
  }
}
