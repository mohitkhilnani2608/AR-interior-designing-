import { useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import RoomShell from './RoomShell';
import ProceduralFurniture from './ProceduralFurniture';

const CAMERA_PRESETS = {
  isometric: { pos: [5.2, 3.9, 5.4], target: [0, 0.5, 0] },
  front: { pos: [0, 2.1, 6.2], target: [0, 0.7, -0.4] },
  top: { pos: [0, 7.6, 0.01], target: [0, 0, 0] },
  corner: { pos: [4.6, 2.4, 4.6], target: [-0.4, 0.6, -0.4] },
};

function CameraRig({ presetKey, controlsRef }) {
  const { camera } = useThree();

  useEffect(() => {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset) return;
    camera.position.set(...preset.pos);
    if (controlsRef.current) {
      controlsRef.current.target.set(...preset.target);
      controlsRef.current.update();
    }
  }, [presetKey, camera, controlsRef]);

  return null;
}

export default function RoomCanvas({
  project,
  selectedId,
  collisionIds,
  cameraPreset,
  onSelectItem,
  onMoveItem,
  onCommitDrag,
}) {
  const controlsRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [5.2, 3.9, 5.4], fov: 42, near: 0.1, far: 50 }}
      style={{ width: '100%', height: '100%' }}
      onPointerMissed={() => onSelectItem(null)}
    >
      <color attach="background" args={['#EAE4D7']} />

      {/* Natural daylight architectural lighting */}
      <ambientLight intensity={0.48} />
      <hemisphereLight args={['#FFFDF8', '#CFC6B4', 0.52]} />
      <directionalLight
        position={[5.5, 8.5, 4.5]}
        intensity={1.25}
        color="#FFF8EC"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4, 4, 5]} intensity={0.32} color="#E9F0F5" />

      <CameraRig presetKey={cameraPreset} controlsRef={controlsRef} />

      <RoomShell room={project.room} onDeselect={() => onSelectItem(null)} />

      {project.items.map((item) => (
        <ProceduralFurniture
          key={item.instanceId}
          item={item}
          isSelected={item.instanceId === selectedId}
          hasCollision={collisionIds.has(item.instanceId)}
          onSelect={onSelectItem}
          onDragStart={() => setIsDragging(true)}
          onDragMove={onMoveItem}
          onDragEnd={() => {
            setIsDragging(false);
            onCommitDrag?.();
          }}
        />
      ))}

      <ContactShadows
        position={[0, 0.002, 0]}
        opacity={0.32}
        scale={12}
        blur={2.2}
        far={3.5}
      />

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enabled={!isDragging}
        enableDamping
        dampingFactor={0.08}
        minDistance={2.2}
        maxDistance={13}
        maxPolarAngle={Math.PI / 2 - 0.04}
      />
    </Canvas>
  );
}
