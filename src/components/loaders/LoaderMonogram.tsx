"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { LoaderProps } from "@/lib/site-loader";
import { WORDMARK_LETTERS, WORDMARK_PLACE, WORDMARK_SIZE } from "./wordmark";

const BACKGROUND = "#0c0c0c";
// Studio palette (see SphereWidget), ordered so neighbours blend cleanly.
const EDGE_COLORS = ["#03C8FF", "#E3CEFC", "#F981FE", "#FF331B", "#F3FF65"];

// In wordmark units: the whole word is about 102 wide.
const LETTER_DEPTH = 5;
const LETTER_MIDDLE = 6.231;

const FADE_DURATION = 0.6;
// The videos behind start this long before the fade ends.
const VIDEO_LEAD = 0.5;

const VERTEX_SHADER = `
  varying vec3 vPosition;
  varying vec3 vNormalView;

  void main() {
    vPosition = position;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Letters fade from the background colour instead of using transparency, which
// would show their back through their front.
const FACE_SHADER = `
  uniform vec3 background;
  uniform float opacity;

  void main() {
    gl_FragColor = vec4(mix(background, vec3(1.0), opacity), 1.0);
  }
`;

const EDGE_SHADER = `
  uniform vec3 background;
  uniform float opacity;
  uniform vec3 colors[${EDGE_COLORS.length}];
  varying vec3 vPosition;
  varying vec3 vNormalView;

  void main() {
    float around = fract(atan(vPosition.y, vPosition.x) / 6.28318);
    float x = around * ${EDGE_COLORS.length}.0;
    int i = int(floor(x));
    int j = i == ${EDGE_COLORS.length - 1} ? 0 : i + 1;
    vec3 color = mix(colors[i], colors[j], smoothstep(0.0, 1.0, fract(x)));
    color *= mix(0.72, 1.0, smoothstep(0.0, 0.9, abs(vNormalView.z)));
    gl_FragColor = vec4(mix(background, color, opacity), 1.0);
  }
`;

function hexToRgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

/** `turn` is in full turns: whole numbers face the camera. */
type LetterPose = { turn: number; opacity: number };

async function createScene(
  canvas: HTMLCanvasElement,
  place: HTMLElement,
  signal: AbortSignal,
) {
  const [THREE, { SVGLoader }] = await Promise.all([
    import("three"),
    import("three/examples/jsm/loaders/SVGLoader.js"),
  ]);
  if (signal.aborted) return null;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor(BACKGROUND);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const word = new THREE.Group();
  scene.add(word);

  const background = { value: new THREE.Vector3(...hexToRgb(BACKGROUND)) };
  const colors = {
    value: EDGE_COLORS.map((hex) => new THREE.Vector3(...hexToRgb(hex))),
  };
  const svgLoader = new SVGLoader();

  // Each letter turns around its own vertical axis.
  const letters = WORDMARK_LETTERS.map((letter) => {
    const svg = svgLoader.parse(`<svg><path d="${letter.d}"/></svg>`);
    const axis = letter.x + letter.w / 2;
    const geometry = new THREE.ExtrudeGeometry(
      SVGLoader.createShapes(svg.paths[0]),
      { depth: LETTER_DEPTH, curveSegments: 16, bevelEnabled: false },
    );
    geometry.translate(-axis, -LETTER_MIDDLE, -LETTER_DEPTH / 2);
    // SVG's y axis points down. A half-turn flips it without mirroring.
    geometry.rotateX(Math.PI);

    const opacity = { value: 0 };
    const materials = [
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FACE_SHADER,
        uniforms: { background, opacity },
      }),
      new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: EDGE_SHADER,
        uniforms: { background, opacity, colors },
      }),
    ];
    const mesh = new THREE.Mesh(geometry, materials);
    mesh.position.set(axis, -LETTER_MIDDLE, 0);
    word.add(mesh);
    return { mesh, geometry, materials, opacity };
  });

  // One unit is one CSS pixel, from the top left corner. No perspective: the
  // wordmark sits in a corner, where it would be seen at an angle.
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, 1, 200);
  camera.position.z = 100;

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    renderer.setSize(width, height, false);
    camera.right = width;
    camera.bottom = -height;
    camera.updateProjectionMatrix();

    const target = place.getBoundingClientRect();
    word.position.set(target.left, -target.top, 0);
    word.scale.setScalar(target.width / WORDMARK_SIZE.width);
  }
  resize();
  window.addEventListener("resize", resize);

  return {
    render(poses: LetterPose[]) {
      letters.forEach(({ mesh, opacity }, index) => {
        mesh.rotation.y = poses[index].turn * Math.PI * 2;
        opacity.value = poses[index].opacity;
      });
      renderer.render(scene, camera);
    },
    dispose() {
      window.removeEventListener("resize", resize);
      letters.forEach(({ geometry, materials }) => {
        geometry.dispose();
        materials.forEach((material) => material.dispose());
      });
      renderer.dispose();
    },
  };
}

export default function LoaderMonogram({
  isReady,
  onFirstFrame,
  onReveal,
  onDone,
  onError,
}: LoaderProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const placeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const controller = new AbortController();
    const context = gsap.context(() => {});
    let stop = () => {};

    function play(scene: NonNullable<Awaited<ReturnType<typeof createScene>>>) {
      // A quarter turn away: each letter opens from its coloured edge and is
      // never seen from behind.
      const poses: LetterPose[] = WORDMARK_LETTERS.map(() => ({
        turn: -0.25,
        opacity: 0,
      }));
      const render = () => scene.render(poses);

      // Every beat ends on the flat wordmark, which is where leaving is allowed.
      function rest() {
        context.add(() => {
          if (isReady()) {
            gsap.to(canvas, {
              opacity: 0,
              duration: FADE_DURATION,
              ease: "power1.inOut",
              onComplete: onDone,
            });
            gsap.delayedCall(FADE_DURATION - VIDEO_LEAD, onReveal);
            return;
          }
          gsap.to(poses, {
            turn: "+=1",
            duration: 1.1,
            ease: "power3.inOut",
            stagger: 0.07,
            onComplete: rest,
          });
        });
      }

      context.add(() => {
        const stagger = 0.07;
        gsap
          .timeline({ onComplete: rest })
          .to(poses, { opacity: 1, duration: 0.4, ease: "none", stagger }, 0)
          .to(
            poses,
            { turn: 0, duration: 1.1, ease: "power3.out", stagger },
            0,
          );
      });
      render();
      gsap.ticker.add(render);
      onFirstFrame();

      stop = () => {
        gsap.ticker.remove(render);
        scene.dispose();
      };
    }

    createScene(canvas, placeRef.current!, controller.signal)
      .then((scene) => {
        if (scene) play(scene);
      })
      .catch(() => {
        if (!controller.signal.aborted) onError();
      });

    return () => {
      controller.abort();
      context.revert();
      stop();
    };
  }, [isReady, onFirstFrame, onReveal, onDone, onError]);

  return (
    <>
      <canvas
        ref={canvasRef}
        id="site-loader-monogram"
        className="absolute inset-0 size-full"
      />
      {/* Empty: the scene measures it to place the 3D wordmark. */}
      <div
        ref={placeRef}
        id="site-loader-monogram-place"
        className={`${WORDMARK_PLACE} aspect-[101.66/17.43]`}
      />
    </>
  );
}
