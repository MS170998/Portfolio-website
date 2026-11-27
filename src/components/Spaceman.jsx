import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AnimationMixer } from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import spacemanScene from "../assets/3d/spaceman.glb";

function Astronaut({ motionEnabled }) {
  const group = useRef();
  const { scene, animations } = useLoader(GLTFLoader, spacemanScene);
  const mixer = useMemo(() => new AnimationMixer(scene), [scene]);

  useEffect(() => {
    const clip = animations.find((a) => a.name === "Idle") || animations[0];
    if (!clip) return undefined;
    const action = mixer.clipAction(clip);
    action.play();
    return () => {
      action.stop();
      mixer.uncacheClip(clip);
    };
  }, [animations, mixer]);

  useFrame((state, delta) => {
    if (!group.current || !motionEnabled) return;
    mixer.update(Math.min(delta, 0.1));
    const t = state.clock.elapsedTime;
    const smoothing = 1 - Math.exp(-3 * Math.min(delta, 0.1));
    group.current.rotation.y += (2.2 + state.pointer.x * 0.16 - group.current.rotation.y) * smoothing;
    group.current.rotation.x += (state.pointer.y * 0.1 - group.current.rotation.x) * smoothing;
    group.current.rotation.z = Math.sin(t * 0.35) * 0.045;
    group.current.position.y = -0.5 + Math.sin(t * 0.65) * 0.08;
  });

  return (
    <group ref={group} position={[0, -0.5, 0]} scale={1.55} rotation={[0, 2.2, -0.08]}>
      <primitive object={scene} />
    </group>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SpacemanCanvas({ motionEnabled = true }) {
  const container = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (container.current) observer.observe(container.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={container} className="astronaut-canvas">
      <SceneBoundary>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          dpr={[1, 1.5]}
          frameloop={visible && motionEnabled ? "always" : "demand"}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <Suspense fallback={null}>
            <Astronaut motionEnabled={motionEnabled} />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
