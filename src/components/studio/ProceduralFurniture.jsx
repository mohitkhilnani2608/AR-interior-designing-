import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getFurnitureById } from '../../utils/spatialValidation';
import { STUDIO_MATERIALS } from '../../data/materials';

const materialPresetMap = new Map(STUDIO_MATERIALS.map((m) => [m.id, m]));

function getMaterialProps(materialId) {
  const preset = materialPresetMap.get(materialId);
  return preset
    ? { roughness: preset.roughness, metalness: preset.metalness }
    : { roughness: 0.72, metalness: 0.04 };
}

function SofaLoungeMesh({ color, matProps }) {
  const wood = '#8B6443';
  return (
    <group>
      {/* Plinth base */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.08, 0.92]} />
        <meshStandardMaterial color={wood} roughness={0.55} />
      </mesh>
      {/* Four oak legs */}
      {[
        [-1.04, 0.05, -0.36],
        [1.04, 0.05, -0.36],
        [-1.04, 0.05, 0.36],
        [1.04, 0.05, 0.36],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.025, 0.018, 0.1, 14]} />
          <meshStandardMaterial color={wood} roughness={0.5} />
        </mesh>
      ))}
      {/* Main deck */}
      <mesh position={[0, 0.25, 0.02]} castShadow receiveShadow>
        <boxGeometry args={[2.24, 0.14, 0.86]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Three seat cushions */}
      {[-0.68, 0, 0.68].map((x, i) => (
        <mesh key={i} position={[x, 0.37, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.14, 0.74]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Backrest frame & cushions */}
      <mesh position={[0, 0.52, -0.36]} castShadow receiveShadow>
        <boxGeometry args={[2.26, 0.44, 0.16]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {[-0.68, 0, 0.68].map((x, i) => (
        <mesh key={i} position={[x, 0.56, -0.23]} rotation={[-0.12, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.65, 0.34, 0.14]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Left and right armrests */}
      {[-1.04, 1.04].map((x, i) => (
        <mesh key={i} position={[x, 0.44, 0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.18, 0.34, 0.88]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
    </group>
  );
}

function SofaSectionalMesh({ color, matProps }) {
  const wood = '#7A5438';
  return (
    <group>
      {/* Main 3-seat span */}
      <mesh position={[0, 0.22, -0.32]} castShadow receiveShadow>
        <boxGeometry args={[2.7, 0.22, 0.9]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Chaise extension */}
      <mesh position={[0.85, 0.22, 0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.22, 1.24]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Seat cushions */}
      {[-0.86, 0, 0.86].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.37, x > 0.5 ? 0.04 : -0.28]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.84, 0.13, x > 0.5 ? 1.46 : 0.78]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Backrest & cushions */}
      <mesh position={[0, 0.54, -0.68]} castShadow receiveShadow>
        <boxGeometry args={[2.7, 0.46, 0.16]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {[-0.85, 0, 0.85].map((x, i) => (
        <mesh key={i} position={[x, 0.56, -0.54]} rotation={[-0.1, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 0.34, 0.14]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Armrests */}
      <mesh position={[-1.27, 0.43, -0.32]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.34, 0.9]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      <mesh position={[1.27, 0.43, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.16, 0.34, 1.42]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Timber legs */}
      {[
        [-1.25, 0.06, -0.68],
        [1.25, 0.06, -0.68],
        [-1.25, 0.06, 0.06],
        [0.42, 0.06, 0.86],
        [1.25, 0.06, 0.86],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.025, 0.02, 0.12, 12]} />
          <meshStandardMaterial color={wood} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function CoffeeTableMesh({ color, matProps }) {
  return (
    <group>
      {/* Tabletop */}
      <mesh position={[0, 0.33, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.32, 0.045, 0.74]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Recessed apron */}
      <mesh position={[0, 0.28, 0]} castShadow>
        <boxGeometry args={[1.14, 0.05, 0.58]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Four cylindrical legs */}
      {[
        [-0.52, 0.14, -0.25],
        [0.52, 0.14, -0.25],
        [-0.52, 0.14, 0.25],
        [0.52, 0.14, 0.25],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.028, 0.022, 0.28, 16]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Decorative ceramic book & vessel accent */}
      <mesh position={[-0.25, 0.37, 0.05]} rotation={[0, 0.18, 0]} castShadow>
        <boxGeometry args={[0.26, 0.032, 0.2]} />
        <meshStandardMaterial color="#EFECE4" roughness={0.8} />
      </mesh>
      <mesh position={[0.22, 0.41, -0.05]} castShadow>
        <cylinderGeometry args={[0.055, 0.07, 0.12, 18]} />
        <meshStandardMaterial color="#254230" roughness={0.5} />
      </mesh>
    </group>
  );
}

function DiningTableMesh({ color, matProps }) {
  return (
    <group>
      {/* Tabletop slab */}
      <mesh position={[0, 0.725, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.05, 0.98]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Twin architectural trestle legs */}
      {[-0.68, 0.68].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.09, 0.7, 0.68]} />
            <meshStandardMaterial color={color} {...matProps} />
          </mesh>
          <mesh position={[0, 0.03, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.22, 0.06, 0.82]} />
            <meshStandardMaterial color={color} {...matProps} />
          </mesh>
        </group>
      ))}
      {/* Stretcher beam */}
      <mesh position={[0, 0.22, 0]} castShadow>
        <boxGeometry args={[1.36, 0.06, 0.07]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
    </group>
  );
}

function DiningChairMesh({ color, matProps }) {
  const frameWood = '#9E7B56';
  return (
    <group>
      {/* Four tapered legs */}
      {[
        [-0.2, 0.22, -0.2],
        [0.2, 0.22, -0.2],
        [-0.2, 0.22, 0.2],
        [0.2, 0.22, 0.2],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.018, 0.014, 0.44, 12]} />
          <meshStandardMaterial color={frameWood} roughness={0.55} />
        </mesh>
      ))}
      {/* Seat frame */}
      <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.46, 0.035, 0.44]} />
        <meshStandardMaterial color={frameWood} roughness={0.55} />
      </mesh>
      {/* Upholstered seat pad */}
      <mesh position={[0, 0.46, 0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.44, 0.045, 0.42]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Backrest posts */}
      {[-0.19, 0.19].map((x, i) => (
        <mesh key={i} position={[x, 0.62, -0.2]} rotation={[-0.08, 0, 0]} castShadow>
          <cylinderGeometry args={[0.016, 0.016, 0.36, 12]} />
          <meshStandardMaterial color={frameWood} roughness={0.55} />
        </mesh>
      ))}
      {/* Bentwood backrest */}
      <mesh position={[0, 0.74, -0.21]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.46, 0.14, 0.035]} />
        <meshStandardMaterial color={frameWood} roughness={0.52} />
      </mesh>
    </group>
  );
}

function ArmchairMesh({ color, matProps }) {
  const timber = '#8B6443';
  return (
    <group>
      {/* Timber side frames & legs */}
      {[-0.36, 0.36].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh position={[0, 0.28, -0.28]} castShadow>
            <boxGeometry args={[0.05, 0.56, 0.06]} />
            <meshStandardMaterial color={timber} roughness={0.52} />
          </mesh>
          <mesh position={[0, 0.28, 0.28]} castShadow>
            <boxGeometry args={[0.05, 0.56, 0.06]} />
            <meshStandardMaterial color={timber} roughness={0.52} />
          </mesh>
          <mesh position={[0, 0.55, 0]} castShadow>
            <boxGeometry args={[0.065, 0.045, 0.66]} />
            <meshStandardMaterial color={timber} roughness={0.52} />
          </mesh>
        </group>
      ))}
      {/* Seat cushion */}
      <mesh position={[0, 0.34, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.16, 0.66]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Angled backrest cushion */}
      <mesh position={[0, 0.56, -0.24]} rotation={[-0.18, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.66, 0.4, 0.15]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
    </group>
  );
}

function BedPlatformMesh({ color, matProps }) {
  const timber = '#A8845E';
  return (
    <group>
      {/* Timber platform frame */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.14, 2.12]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Oak legs */}
      {[
        [-0.82, 0.065, -0.96],
        [0.82, 0.065, -0.96],
        [-0.82, 0.065, 0.96],
        [0.82, 0.065, 0.96],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.03, 0.022, 0.13, 14]} />
          <meshStandardMaterial color={timber} roughness={0.55} />
        </mesh>
      ))}
      {/* Tall upholstered headboard */}
      <mesh position={[0, 0.58, -1.01]} castShadow receiveShadow>
        <boxGeometry args={[1.85, 0.92, 0.1]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Mattress */}
      <mesh position={[0, 0.36, 0.04]} castShadow receiveShadow>
        <boxGeometry args={[1.64, 0.22, 1.98]} />
        <meshStandardMaterial color="#F7F4EE" roughness={0.9} />
      </mesh>
      {/* Folded duvet layer */}
      <mesh position={[0, 0.4, 0.36]} castShadow receiveShadow>
        <boxGeometry args={[1.68, 0.18, 1.34]} />
        <meshStandardMaterial color="#DDD5C5" roughness={0.92} />
      </mesh>
      {/* Twin pillows */}
      {[-0.4, 0.4].map((x, i) => (
        <mesh key={i} position={[x, 0.51, -0.68]} rotation={[0.16, 0, 0]} castShadow>
          <boxGeometry args={[0.64, 0.12, 0.42]} />
          <meshStandardMaterial color="#FFFFFF" roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function WardrobeMesh({ color, matProps }) {
  const brass = '#B8924A';
  return (
    <group>
      {/* Plinth base */}
      <mesh position={[0, 0.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.44, 0.1, 0.58]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Cabinet body */}
      <mesh position={[0, 1.09, -0.01]} castShadow receiveShadow>
        <boxGeometry args={[1.48, 2.0, 0.58]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Twin front doors */}
      {[-0.365, 0.365].map((x, i) => (
        <mesh key={i} position={[x, 1.09, 0.29]} castShadow receiveShadow>
          <boxGeometry args={[0.71, 1.94, 0.03]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Brushed brass pulls */}
      {[-0.06, 0.06].map((x, i) => (
        <mesh key={i} position={[x, 1.08, 0.32]} castShadow>
          <boxGeometry args={[0.018, 0.28, 0.024]} />
          <meshStandardMaterial color={brass} metalness={0.85} roughness={0.28} />
        </mesh>
      ))}
    </group>
  );
}

function SideboardMesh({ color, matProps }) {
  const brass = '#B8924A';
  return (
    <group>
      {/* Cabinet carcass */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.82, 0.5, 0.46]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* 4 front panels */}
      {[-0.66, -0.22, 0.22, 0.66].map((x, i) => (
        <mesh key={i} position={[x, 0.45, 0.235]} castShadow>
          <boxGeometry args={[0.42, 0.46, 0.02]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
      {/* Brass pulls */}
      {[-0.5, -0.08, 0.08, 0.5].map((x, i) => (
        <mesh key={i} position={[x, 0.55, 0.255]} castShadow>
          <boxGeometry args={[0.015, 0.1, 0.016]} />
          <meshStandardMaterial color={brass} metalness={0.85} roughness={0.28} />
        </mesh>
      ))}
      {/* Four tapered legs */}
      {[
        [-0.82, 0.1, -0.17],
        [0.82, 0.1, -0.17],
        [-0.82, 0.1, 0.17],
        [0.82, 0.1, 0.17],
      ].map((pos, i) => (
        <mesh key={i} position={pos} castShadow>
          <cylinderGeometry args={[0.022, 0.014, 0.2, 12]} />
          <meshStandardMaterial color={color} {...matProps} />
        </mesh>
      ))}
    </group>
  );
}

function FloorLampMesh({ color, matProps }) {
  return (
    <group>
      {/* Weighted travertine stone base */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.2, 0.08, 24]} />
        <meshStandardMaterial color="#DFD7C8" roughness={0.72} />
      </mesh>
      {/* Brass vertical stem */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.016, 0.018, 1.56, 16]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Overhanging arm */}
      <mesh position={[0.14, 1.62, 0]} rotation={[0, 0, -Math.PI / 2.6]} castShadow>
        <cylinderGeometry args={[0.012, 0.014, 0.34, 12]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Warm linen drum shade */}
      <mesh position={[0.24, 1.56, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.26, 24, 1, true]} />
        <meshStandardMaterial
          color="#F5EFE2"
          emissive="#FFE7BA"
          emissiveIntensity={0.35}
          roughness={0.85}
          side={THREE.DoubleSide}
        />
      </mesh>
      <pointLight position={[0.24, 1.5, 0]} intensity={0.45} distance={3.4} color="#FFE5B4" />
    </group>
  );
}

function OlivePlanterMesh({ color, matProps }) {
  return (
    <group>
      {/* Cylindrical stoneware planter */}
      <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.23, 0.19, 0.44, 24]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      {/* Soil disc */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.02, 20]} />
        <meshStandardMaterial color="#3E3328" roughness={0.95} />
      </mesh>
      {/* Main trunk */}
      <mesh position={[0, 0.72, 0]} rotation={[0.05, 0, 0.04]} castShadow>
        <cylinderGeometry args={[0.022, 0.036, 0.64, 12]} />
        <meshStandardMaterial color="#6A533E" roughness={0.85} />
      </mesh>
      {/* Botanical foliage clusters */}
      {[
        [0, 1.15, 0, 0.22],
        [-0.16, 1.05, 0.1, 0.16],
        [0.16, 1.1, -0.08, 0.17],
        [0.08, 1.28, 0.12, 0.15],
        [-0.1, 1.24, -0.1, 0.14],
      ].map(([x, y, z, r], i) => (
        <mesh key={i} position={[x, y, z]} castShadow>
          <dodecahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#5D6E51' : '#4C5C41'} roughness={0.88} />
        </mesh>
      ))}
    </group>
  );
}

function AreaRugMesh({ color, matProps }) {
  return (
    <group>
      <mesh position={[0, 0.012, 0]} receiveShadow>
        <boxGeometry args={[2.8, 0.022, 1.9]} />
        <meshStandardMaterial color={color} {...matProps} />
      </mesh>
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[2.56, 0.02, 1.66]} />
        <meshStandardMaterial color={color} roughness={0.96} />
      </mesh>
    </group>
  );
}

function renderModelByType(modelType, color, matProps) {
  switch (modelType) {
    case 'sofa-lounge':
      return <SofaLoungeMesh color={color} matProps={matProps} />;
    case 'sofa-sectional':
      return <SofaSectionalMesh color={color} matProps={matProps} />;
    case 'coffee-table':
      return <CoffeeTableMesh color={color} matProps={matProps} />;
    case 'dining-table':
      return <DiningTableMesh color={color} matProps={matProps} />;
    case 'dining-chair':
      return <DiningChairMesh color={color} matProps={matProps} />;
    case 'armchair':
      return <ArmchairMesh color={color} matProps={matProps} />;
    case 'bed-platform':
      return <BedPlatformMesh color={color} matProps={matProps} />;
    case 'wardrobe':
      return <WardrobeMesh color={color} matProps={matProps} />;
    case 'sideboard':
      return <SideboardMesh color={color} matProps={matProps} />;
    case 'floor-lamp':
      return <FloorLampMesh color={color} matProps={matProps} />;
    case 'plant-olive':
      return <OlivePlanterMesh color={color} matProps={matProps} />;
    case 'area-rug':
      return <AreaRugMesh color={color} matProps={matProps} />;
    default:
      return <CoffeeTableMesh color={color} matProps={matProps} />;
  }
}

export default function ProceduralFurniture({
  item,
  isSelected,
  hasCollision,
  onSelect,
  onDragStart,
  onDragMove,
  onDragEnd,
}) {
  const sku = getFurnitureById(item.furnitureId);
  const draggingRef = useRef(false);
  const dragPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), []);
  const hitPoint = useMemo(() => new THREE.Vector3(), []);

  if (!sku) return null;

  const matProps = getMaterialProps(item.material || sku.materialId);
  const scale = item.scale || 1;
  const ringRadius = Math.max(sku.dimensions.width, sku.dimensions.depth) * 0.56;

  const handlePointerDown = (e) => {
    e.stopPropagation();
    onSelect(item.instanceId);
    if (onDragStart && e.button === 0) {
      draggingRef.current = true;
      e.target.setPointerCapture?.(e.pointerId);
      onDragStart();
    }
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current || !onDragMove) return;
    e.stopPropagation();
    if (e.ray.intersectPlane(dragPlane, hitPoint)) {
      onDragMove(item.instanceId, [hitPoint.x, 0, hitPoint.z]);
    }
  };

  const handlePointerUp = (e) => {
    if (!draggingRef.current) return;
    e.stopPropagation();
    draggingRef.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
    onDragEnd?.();
  };

  return (
    <group
      position={item.position}
      rotation={[0, item.rotationY || 0, 0]}
      scale={[scale, scale, scale]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {renderModelByType(sku.modelType, item.color || sku.colors[0].hex, matProps)}

      {(isSelected || hasCollision) && (
        <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[ringRadius * 0.94, ringRadius, 48]} />
          <meshBasicMaterial
            color={hasCollision ? '#B83B36' : '#1F3D2B'}
            transparent
            opacity={0.85}
          />
        </mesh>
      )}
    </group>
  );
}
