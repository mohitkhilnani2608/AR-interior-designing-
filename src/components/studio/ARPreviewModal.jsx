import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import { X, Smartphone, Camera, Box, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { FURNITURE_CATALOG } from '../../data/furniture';
import { detectARCapabilities } from '../../services/arCapabilityService';
import ProceduralFurniture from './ProceduralFurniture';

/**
 * Honest AR Experience Modal:
 * 1. Runs genuine runtime browser/device capability detection.
 * 2. Supports real WebXR `immersive-ar` + `hit-test` floor placement where available.
 * 3. Offers live camera passthrough calibration with explicit permission & error states.
 * 4. Clearly separates true-to-scale Interactive 3D Preview from Camera-Based AR.
 */
export default function ARPreviewModal({
  open,
  initialFurniture,
  initialColor,
  onClose,
}) {
  const [selectedSku, setSelectedSku] = useState(
    initialFurniture || FURNITURE_CATALOG[0]
  );
  const [selectedColor, setSelectedColor] = useState(
    initialColor || (initialFurniture || FURNITURE_CATALOG[0]).colors[0]
  );
  const [capabilities, setCapabilities] = useState(null);
  const [activeMode, setActiveMode] = useState('3d-inspection');
  const [cameraStatus, setCameraStatus] = useState('idle'); // idle | requesting | active | error
  const [cameraError, setCameraError] = useState('');
  const [xrStatus, setXrStatus] = useState('');
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const xrCanvasRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    let mounted = true;
    detectARCapabilities().then((caps) => {
      if (mounted) setCapabilities(caps);
    });
    return () => {
      mounted = false;
    };
  }, [open]);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  useEffect(() => {
    return () => stopCameraStream();
  }, []);

  const handleClose = () => {
    stopCameraStream();
    setCameraStatus('idle');
    setActiveMode('3d-inspection');
    setCameraError('');
    setXrStatus('');
    onClose();
  };

  const startCameraPassthrough = async () => {
    setActiveMode('camera-ar');
    setCameraStatus('requesting');
    setCameraError('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('error');
      setCameraError(
        'Camera API (navigator.mediaDevices.getUserMedia) is unavailable in this browser context.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraStatus('active');
    } catch (err) {
      setCameraStatus('error');
      if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
        setCameraError(
          'Camera permission was denied. Allow camera access in your browser site settings and retry.'
        );
      } else if (err?.name === 'NotFoundError' || err?.name === 'DevicesNotFoundError') {
        setCameraError(
          'No physical camera device was detected on this machine. Use the Interactive 3D Scale Inspection view instead.'
        );
      } else {
        setCameraError(err?.message || 'Unable to start camera feed.');
      }
    }
  };

  const launchWebXRHitTest = async () => {
    if (!capabilities?.immersiveARSupported || !navigator.xr) {
      setXrStatus('WebXR immersive-ar is not supported by this browser.');
      return;
    }

    setXrStatus('Requesting WebXR immersive-ar session with hit-test...');
    try {
      const session = await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay'],
        domOverlay: { root: document.body },
      });

      const canvas = xrCanvasRef.current || document.createElement('canvas');
      const gl = canvas.getContext('webgl2', { xrCompatible: true }) || canvas.getContext('webgl', { xrCompatible: true });
      const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true });
      renderer.xr.enabled = true;
      await renderer.xr.setSession(session);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera();
      scene.add(new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1.1));

      const reticle = new THREE.Mesh(
        new THREE.RingGeometry(0.14, 0.18, 32).rotateX(-Math.PI / 2),
        new THREE.MeshBasicMaterial({ color: 0x1f3d2b })
      );
      reticle.matrixAutoUpdate = false;
      reticle.visible = false;
      scene.add(reticle);

      // True-to-scale bounding placement marker
      const { width, depth, height } = selectedSku.dimensions;
      const previewGroup = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, depth),
        new THREE.MeshStandardMaterial({
          color: selectedColor.hex,
          roughness: 0.7,
        })
      );
      body.position.y = height / 2;
      previewGroup.add(body);
      previewGroup.visible = false;
      scene.add(previewGroup);

      const referenceSpace = await session.requestReferenceSpace('local');
      const viewerSpace = await session.requestReferenceSpace('viewer');
      const hitTestSource = await session.requestHitTestSource({ space: viewerSpace });

      const controller = renderer.xr.getController(0);
      controller.addEventListener('select', () => {
        if (reticle.visible) {
          previewGroup.position.setFromMatrixPosition(reticle.matrix);
          previewGroup.visible = true;
        }
      });
      scene.add(controller);

      setXrStatus('WebXR session active. Scan your floor and tap to place furniture.');

      renderer.setAnimationLoop((_timestamp, frame) => {
        if (frame) {
          const results = frame.getHitTestResults(hitTestSource);
          if (results.length > 0) {
            const pose = results[0].getPose(referenceSpace);
            if (pose) {
              reticle.visible = true;
              reticle.matrix.fromArray(pose.transform.matrix);
            }
          } else {
            reticle.visible = false;
          }
        }
        renderer.render(scene, camera);
      });

      session.addEventListener('end', () => {
        renderer.setAnimationLoop(null);
        setXrStatus('WebXR AR session ended.');
      });
    } catch (err) {
      setXrStatus(err?.message || 'Unable to launch WebXR AR session.');
    }
  };

  if (!open) return null;

  const previewInstance = {
    instanceId: 'ar-preview-item',
    furnitureId: selectedSku.id,
    position: [0, 0, 0],
    rotationY: 0.35,
    scale: 1,
    color: selectedColor?.hex || selectedSku.colors[0].hex,
    material: selectedSku.materialId,
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="ar-modal-title">
      <div className="modal modal--wide">
        <div className="modal__header">
          <div>
            <span className="t-label">Spatial Validation &amp; AR</span>
            <h2 id="ar-modal-title" className="t-h2" style={{ fontSize: '1.85rem', marginTop: 4 }}>
              True-to-Scale AR Preview
            </h2>
          </div>
          <button type="button" className="modal__close" onClick={handleClose} aria-label="Close AR modal">
            <X size={18} />
          </button>
        </div>

        {/* Device Capability Diagnostics */}
        <div
          style={{
            padding: 14,
            borderRadius: 'var(--r-md)',
            background: 'var(--bg-surface)',
            border: '1px solid var(--hairline)',
            marginBottom: 18,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {capabilities?.immersiveARSupported ? (
              <CheckCircle2 size={18} color="var(--success)" />
            ) : (
              <AlertTriangle size={18} color="var(--warning)" />
            )}
            <div style={{ fontSize: '0.84rem' }}>
              <strong>
                {capabilities?.immersiveARSupported
                  ? 'WebXR Spatial AR Ready'
                  : 'WebXR Spatial AR Unsupported in This Browser'}
              </strong>
              <div style={{ color: 'var(--ink-muted)', marginTop: 2 }}>
                {capabilities?.reason || 'Checking WebXR & camera hardware capabilities...'}
              </div>
            </div>
          </div>

          <div className="btn-row">
            <button
              type="button"
              className={`btn btn--sm ${activeMode === '3d-inspection' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={() => {
                stopCameraStream();
                setCameraStatus('idle');
                setActiveMode('3d-inspection');
              }}
            >
              <Box size={14} />
              <span>3D Scale View</span>
            </button>
            <button
              type="button"
              className={`btn btn--sm ${activeMode === 'camera-ar' ? 'btn--primary' : 'btn--secondary'}`}
              onClick={startCameraPassthrough}
            >
              <Camera size={14} />
              <span>Camera Overlay</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={launchWebXRHitTest}
              disabled={!capabilities?.immersiveARSupported}
              title={
                capabilities?.immersiveARSupported
                  ? 'Launch WebXR Hit-Test AR'
                  : 'Requires WebXR-enabled mobile browser (e.g. Android Chrome with ARCore)'
              }
            >
              <Smartphone size={14} />
              <span>Start WebXR AR</span>
            </button>
          </div>
        </div>

        {xrStatus && (
          <div className="badge badge--gold" style={{ marginBottom: 12 }}>
            {xrStatus}
          </div>
        )}

        <div className="ar-modal-grid">
          {/* Left Viewport: Clearly distinguishes Interactive 3D vs Camera Overlay */}
          <div
            style={{
              position: 'relative',
              height: 'clamp(250px, 38dvh, 360px)',
              borderRadius: 'var(--r-md)',
              overflow: 'hidden',
              border: '1px solid var(--hairline-strong)',
              backgroundColor: activeMode === 'camera-ar' ? '#181A18' : '#EAE4D7',
              touchAction: 'none',
            }}
          >
            {activeMode === 'camera-ar' && (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: cameraStatus === 'active' ? 1 : 0,
                  }}
                />
                {cameraStatus === 'active' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      pointerEvents: 'none',
                    }}
                  >
                    <Canvas
                      gl={{ alpha: true }}
                      camera={{ position: [2.2, 1.5, 2.4], fov: 45 }}
                      style={{ background: 'transparent' }}
                    >
                      <ambientLight intensity={0.85} />
                      <directionalLight position={[3, 5, 3]} intensity={1.1} />
                      <ProceduralFurniture
                        item={previewInstance}
                        isSelected={false}
                        hasCollision={false}
                        onSelect={() => {}}
                      />
                    </Canvas>
                  </div>
                )}

                {cameraStatus === 'requesting' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'grid',
                      placeItems: 'center',
                      color: '#F7F4EE',
                      padding: 24,
                      textAlign: 'center',
                    }}
                  >
                    Requesting camera permission from your browser...
                  </div>
                )}

                {cameraStatus === 'error' && (
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 12,
                      padding: 24,
                      textAlign: 'center',
                      color: '#F7F4EE',
                    }}
                  >
                    <AlertTriangle size={28} color="#B8924A" />
                    <strong style={{ fontSize: '0.95rem' }}>Camera Feed Unavailable</strong>
                    <p style={{ fontSize: '0.82rem', color: '#D0D3CE', maxWidth: 340 }}>
                      {cameraError}
                    </p>
                    <div className="btn-row">
                      <button
                        type="button"
                        className="btn btn--inverse btn--sm"
                        onClick={startCameraPassthrough}
                      >
                        <RefreshCw size={13} />
                        <span>Retry Camera</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        style={{ color: '#F7F4EE', borderColor: 'rgba(247,244,238,0.35)' }}
                        onClick={() => setActiveMode('3d-inspection')}
                      >
                        Switch to 3D Scale View
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {activeMode === '3d-inspection' && (
              <Canvas shadows dpr={[1, 2]} camera={{ position: [2.4, 1.55, 2.6], fov: 42 }}>
                <color attach="background" args={['#EAE4D7']} />
                <ambientLight intensity={0.55} />
                <directionalLight position={[4, 6, 4]} intensity={1.2} castShadow />
                <gridHelper args={[4, 8, '#9A9386', '#D2CBBF']} position={[0, 0, 0]} />
                <ProceduralFurniture
                  item={previewInstance}
                  isSelected={false}
                  hasCollision={false}
                  onSelect={() => {}}
                />
                <ContactShadows position={[0, 0.002, 0]} opacity={0.3} scale={5} blur={2} />
                <OrbitControls makeDefault enablePan={false} minDistance={1.5} maxDistance={6} />
              </Canvas>
            )}

            <div
              style={{
                position: 'absolute',
                left: 12,
                bottom: 12,
                padding: '5px 10px',
                background: 'rgba(24,26,24,0.82)',
                color: '#F7F4EE',
                borderRadius: 4,
                fontSize: '0.72rem',
              }}
            >
              {activeMode === 'camera-ar'
                ? 'Camera Passthrough Overlay (Not Spatial SLAM)'
                : 'Interactive 3D Scale Inspection (1:1 Meter Grid)'}
            </div>
          </div>

          {/* Right Controls: Select Furniture + Camera Instructions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="field">
              <label htmlFor="ar-sku-select" className="field__label">
                Select Furniture Piece
              </label>
              <select
                id="ar-sku-select"
                className="select"
                value={selectedSku.id}
                onChange={(e) => {
                  const found = FURNITURE_CATALOG.find((f) => f.id === e.target.value);
                  if (found) {
                    setSelectedSku(found);
                    setSelectedColor(found.colors[0]);
                  }
                }}
              >
                {FURNITURE_CATALOG.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <span className="field__label">Finish Swatch</span>
              <div className="swatch-row">
                {selectedSku.colors.map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    className={`swatch${selectedColor?.hex === c.hex ? ' is-selected' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setSelectedColor(c)}
                    title={c.name}
                    aria-label={c.name}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                padding: 12,
                borderRadius: 'var(--r-md)',
                background: 'var(--bg-surface)',
                border: '1px solid var(--hairline)',
                fontSize: '0.8rem',
              }}
            >
              <div className="t-label" style={{ fontSize: '0.7rem', marginBottom: 6 }}>
                Real-World Scale Dimensions
              </div>
              <div className="font-mono">
                Width: {selectedSku.dimensions.width.toFixed(2)} m · Depth:{' '}
                {selectedSku.dimensions.depth.toFixed(2)} m · Height:{' '}
                {selectedSku.dimensions.height.toFixed(2)} m
              </div>
            </div>

            <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', lineHeight: 1.55 }}>
              <strong>How AR placement works:</strong>
              <ol style={{ paddingLeft: 18, listStyle: 'decimal', marginTop: 4 }}>
                <li>Allow camera access when prompted by your browser.</li>
                <li>Point the rear camera toward a well-lit floor surface.</li>
                <li>
                  On WebXR-enabled devices (Android Chrome + ARCore), tap the detected floor reticle
                  to anchor the 1:1 model.
                </li>
              </ol>
            </div>
          </div>
        </div>
        <canvas ref={xrCanvasRef} style={{ display: 'none' }} />
      </div>
    </div>
  );
}
