export const clamp = (v) => Math.min(1, Math.max(0, v))
export const inOut = (p) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2)
// How far t is between the times a and b, from 0 to 1, eased
export const during = (t, a, b) => inOut(clamp((t - a) / (b - a)))

export const lessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
