export interface FourierParams {
  J: number;  // First amplitude
  K: number;  // Second amplitude
  L: number;  // Third amplitude
  a: number;  // First frequency
  b: number;  // Second frequency
  c: number;  // Third frequency
}

export type AnimationMode = 'canvas-rotate' | 'segment-rotate';

export interface Point {
  x: number;
  y: number;
}

export interface ComplexNumber {
  real: number;
  imag: number;
}
