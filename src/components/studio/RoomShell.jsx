import { FLOOR_FINISHES } from '../../data/materials';

export default function RoomShell({ room, onDeselect }) {
  const { width, depth, height, wallColor, floorFinishId, showWindow, showGrid } = room;
  const floorFinish =
    FLOOR_FINISHES.find((f) => f.id === floorFinishId) || FLOOR_FINISHES[0];

  const wallThickness = 0.14;
  const halfW = width / 2;
  const halfD = depth / 2;

  return (
    <group>
      {/* Main Architectural Floor */}
      <mesh
        position={[0, -0.05, 0]}
        receiveShadow
        onPointerDown={(e) => {
          e.stopPropagation();
          onDeselect?.();
        }}
      >
        <boxGeometry args={[width + wallThickness, 0.1, depth + wallThickness]} />
        <meshStandardMaterial color={floorFinish.hex} roughness={floorFinish.roughness} />
      </mesh>

      {/* Subtle Floor Grid Helper clamped exactly to room floor dimensions */}
      {showGrid && (
        <gridHelper
          args={[1, 12, '#8D877A', '#C8C1B3']}
          position={[0, 0.003, 0]}
          scale={[width, 1, depth]}
        />
      )}

      {/* Back Wall */}
      <mesh position={[0, height / 2, -halfD - wallThickness / 2]} receiveShadow castShadow>
        <boxGeometry args={[width + wallThickness, height, wallThickness]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-halfW - wallThickness / 2, height / 2, 0]} receiveShadow castShadow>
        <boxGeometry args={[wallThickness, height, depth]} />
        <meshStandardMaterial color={wallColor} roughness={0.9} />
      </mesh>

      {/* Baseboard Trim — Back & Left */}
      <mesh position={[0, 0.055, -halfD + 0.01]} receiveShadow>
        <boxGeometry args={[width, 0.11, 0.02]} />
        <meshStandardMaterial color="#EAE4D8" roughness={0.65} />
      </mesh>
      <mesh position={[-halfW + 0.01, 0.055, 0]} receiveShadow>
        <boxGeometry args={[0.02, 0.11, depth]} />
        <meshStandardMaterial color="#EAE4D8" roughness={0.65} />
      </mesh>

      {/* Architectural Window Assembly on Back Wall */}
      {showWindow && (
        <group position={[0, Math.min(height - 0.85, 1.48), -halfD + 0.015]}>
          {/* Outer Timber Window Frame */}
          <mesh castShadow>
            <boxGeometry args={[Math.min(width * 0.46, 2.2), 1.38, 0.06]} />
            <meshStandardMaterial color="#6F533B" roughness={0.55} />
          </mesh>
          {/* Daylight Window Glass Pane */}
          <mesh position={[0, 0, 0.032]}>
            <planeGeometry args={[Math.min(width * 0.46, 2.2) - 0.14, 1.24]} />
            <meshStandardMaterial
              color="#DCE8EE"
              emissive="#F4F9FC"
              emissiveIntensity={0.55}
              roughness={0.12}
              metalness={0.08}
            />
          </mesh>
          {/* Center Vertical Mullion */}
          <mesh position={[0, 0, 0.038]}>
            <boxGeometry args={[0.045, 1.28, 0.024]} />
            <meshStandardMaterial color="#6F533B" roughness={0.55} />
          </mesh>
          {/* Horizontal Transom Bar */}
          <mesh position={[0, 0.16, 0.038]}>
            <boxGeometry args={[Math.min(width * 0.46, 2.2) - 0.12, 0.035, 0.022]} />
            <meshStandardMaterial color="#6F533B" roughness={0.55} />
          </mesh>
          {/* Window Sill */}
          <mesh position={[0, -0.71, 0.05]} castShadow>
            <boxGeometry args={[Math.min(width * 0.46, 2.2) + 0.12, 0.04, 0.14]} />
            <meshStandardMaterial color="#EDE7DC" roughness={0.6} />
          </mesh>
        </group>
      )}
    </group>
  );
}
