/**
 * Curated catalog of standalone pieces in shader-garden.
 */
export const PIECES = [
  {
    id: "rose-led",
    title: "Bioluminescent LED Rose",
    file: "pieces/rose-led.html",
    tech: "Canvas 2D · 3D Parametric · Glass Refraction",
    description:
      "Parametric 3D rose surface rendered as depth-sorted LED point sprites, half-res screen-blended bloom, and a refractive rain-glass layer you can wipe with your pointer.",
    accent: "#fb7185",
  },
  {
    id: "botanical-point-lines",
    title: "Botanical Point-Lines Studio",
    file: "pieces/botanical-point-lines.html",
    tech: "Canvas 2D · Procedural Flora · Studio Controls",
    description:
      "Delicate point-line botanical growth and harmonic stems with live studio controls, interactive wind, and organic palettes.",
    accent: "#34d399",
  },
  {
    id: "orbital-attractors",
    title: "Strange Attractor Ink & Light",
    file: "pieces/orbital-attractors.html",
    tech: "Canvas 2D · 3D ODE Integrator · Half-Res Bloom",
    description:
      "Real-time 3D Lorenz, Thomas, and Halvorsen strange attractors with velocity-mapped chromatic ribbons, pointer-orbit camera, and additive bloom.",
    accent: "#38bdf8",
  },
  {
    id: "wave-interference",
    title: "Caustic Wave Lattice",
    file: "pieces/wave-interference.html",
    tech: "WebGPU / Canvas 2D · Wave Physics · Caustics",
    description:
      "Multi-source wave interference and caustic light field with automatic WebGPU acceleration (and Canvas 2D fallback) — click anywhere to spawn phase-locked ripples.",
    accent: "#a78bfa",
  },
];
