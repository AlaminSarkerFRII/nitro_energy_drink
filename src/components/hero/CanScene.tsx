import { Suspense, useEffect, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera, Sparkles, useTexture } from "@react-three/drei";
import { MathUtils, type Group, type MeshBasicMaterial, type Texture } from "three";

import canImg from "../../assets/nitro-can.png";

useTexture.preload(canImg);

type Pointer = { x: number; y: number };

const FOV = 25;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/* ------------------------------------------------------------------
   The can: a textured plane that
   1) drops + fades in on load
   2) floats gently
   3) tilts toward the cursor (parallax)
   Layout values mirror the Figma frame: 54% of the stage width,
   centred at 49.4% / 38%.
------------------------------------------------------------------- */
function Can({ pointer, reduceMotion }: { pointer: RefObject<Pointer>; reduceMotion: boolean }) {
  const group = useRef<Group>(null);
  const material = useRef<MeshBasicMaterial>(null);
  const texture = useTexture(canImg) as Texture;
  const size = useThree((s) => s.size);

  const mobile = size.width < 650;
  const width = size.width * (mobile ? 1 : 0.54);
  const img = texture.image as { width: number; height: number };
  const height = width * (img.height / img.width);

  const baseX = (mobile ? 0 : 0.494 - 0.5) * size.width;
  const baseY = (0.5 - (mobile ? 0.4 : 0.38)) * size.height;

  useFrame(({ clock }, delta) => {
    const g = group.current;
    const m = material.current;
    if (!g || !m) return;

    const t = clock.elapsedTime;
    const p = reduceMotion ? 1 : easeOutCubic(MathUtils.clamp((t - 0.15) / 0.9, 0, 1));

    m.opacity = p;
    g.position.y = baseY - (1 - p) * size.height * 0.08;
    g.rotation.z = -0.05 * (1 - p);

    if (!reduceMotion) {
      g.position.y += Math.sin(t * 1.2) * size.height * 0.008;
      g.rotation.y = MathUtils.damp(g.rotation.y, pointer.current.x * 0.14, 3, delta);
      g.rotation.x = MathUtils.damp(g.rotation.x, -pointer.current.y * 0.08, 3, delta);
    }
  });

  return (
    <group ref={group} position={[baseX, baseY, 0]}>
      <mesh>
        <planeGeometry args={[width, height]} />
        <meshBasicMaterial ref={material} map={texture} transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Scene({ pointer, reduceMotion }: { pointer: RefObject<Pointer>; reduceMotion: boolean }) {
  const size = useThree((s) => s.size);
  // Place the camera so 1 world unit == 1 CSS pixel at z = 0
  const z = size.height / 2 / Math.tan(MathUtils.degToRad(FOV / 2));

  return (
    <>
      <PerspectiveCamera makeDefault fov={FOV} position={[0, 0, z]} near={1} far={z * 4} />

      {/* lime sparks floating behind the can */}
      {!reduceMotion && (
        <Sparkles
          count={45}
          scale={[size.width * 0.75, size.height * 0.9, 60]}
          position={[0, 0, -60]}
          size={5}
          speed={0.35}
          opacity={0.8}
          color="#E0E600"
        />
      )}

      <Suspense fallback={null}>
        <Can pointer={pointer} reduceMotion={reduceMotion} />
      </Suspense>
    </>
  );
}

export default function CanScene({ reduceMotion }: { reduceMotion: boolean }) {
  const pointer = useRef<Pointer>({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <Canvas dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
      <Scene pointer={pointer} reduceMotion={reduceMotion} />
    </Canvas>
  );
}