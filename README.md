# shader-garden

[![CI](https://github.com/5UM-4N/shader-garden/actions/workflows/ci.yml/badge.svg)](https://github.com/5UM-4N/shader-garden/actions/workflows/ci.yml)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![Zero Build Step](https://img.shields.io/badge/build-none-blue)
![License: MIT](https://img.shields.io/badge/license-MIT-green)

**A curated, zero-dependency interactive generative art & physics gallery built with pure HTML5 Canvas 2D and WebGPU.**

Every piece runs standalone in any modern browser with zero libraries, zero build step, an interactive parameter HUD, live FPS telemetry, `prefers-reduced-motion` support, and one-click **PNG / WebM** export.

🔗 **Live Gallery:** https://5um-4n.github.io/shader-garden/

---

## Pieces

| Piece | Tech | Highlights |
| --- | --- | --- |
| **Bioluminescent LED Rose** (`pieces/rose-led.html`) | Canvas 2D · 3D Parametric · Glass Refraction | Depth-sorted LED sprites on a parametric 3D rose + stem/leaves, half-res screen-blended bloom, and refractive rain-glass droplets you can wipe or click to spawn. |
| **Botanical Point-Lines Studio** (`pieces/botanical-point-lines.html`) | Canvas 2D · Procedural Flora | Delicate point-line botanical growth and harmonic stems with live studio controls and organic palettes. |
| **Strange Attractor Ink & Light** (`pieces/orbital-attractors.html`) | Canvas 2D · 3D ODE Integrator | Real-time Lorenz, Thomas, and Halvorsen attractors with velocity-mapped chromatic ribbons, pointer-orbit camera, and additive bloom. |
| **Caustic Wave Lattice** (`pieces/wave-interference.html`) | WebGPU / Canvas 2D · Wave Physics | Multi-source wave interference and caustic light field; click anywhere to spawn new phase-locked wave sources. |

## Controls

- **HUD Sliders**: Adjust bloom glow, wind/speed, particle/LED density, and color palettes in real time.
- **`H`**: Show / hide the parameter HUD.
- **`Space`**: Pause / resume simulation.
- **`R`**: Reseed / reset simulation.
- **Export PNG / Record WebM**: Capture high-res snapshots or live WebM video directly from the canvas.

## Run Locally

```bash
git clone https://github.com/5UM-4N/shader-garden.git
cd shader-garden
python3 -m http.server 8080
# Open http://localhost:8080
```

Run verification tests:

```bash
npm test
```

## License

MIT — see [LICENSE](LICENSE).
