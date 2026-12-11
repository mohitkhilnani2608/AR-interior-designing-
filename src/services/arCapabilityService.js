/**
 * Detects genuine WebXR immersive-ar and camera access capabilities.
 * Clearly distinguishes full WebXR spatial hit-testing from live camera passthrough
 * and standard 3D viewport fallbacks.
 */
export async function detectARCapabilities() {
  const isBrowser = typeof window !== 'undefined';
  if (!isBrowser) {
    return {
      isSecureContext: false,
      webXRSupported: false,
      immersiveARSupported: false,
      cameraApiSupported: false,
      recommendedMode: '3d-fallback',
      reason: 'AR hardware APIs are only available in a browser session.',
    };
  }

  const isSecureContext = Boolean(window.isSecureContext);
  const webXRSupported = 'xr' in navigator && typeof navigator.xr?.isSessionSupported === 'function';
  let immersiveARSupported = false;

  if (webXRSupported && isSecureContext) {
    try {
      immersiveARSupported = await navigator.xr.isSessionSupported('immersive-ar');
    } catch {
      immersiveARSupported = false;
    }
  }

  const cameraApiSupported = Boolean(
    navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function'
  );

  let recommendedMode = '3d-fallback';
  let reason =
    'This device/browser does not expose WebXR immersive-ar. You can inspect true-to-scale dimensions in 3D or use a rear camera feed if available.';

  if (immersiveARSupported) {
    recommendedMode = 'webxr-ar';
    reason = 'WebXR immersive-ar with floor hit-testing is supported on this device.';
  } else if (cameraApiSupported && isSecureContext) {
    recommendedMode = 'camera-overlay';
    reason =
      'WebXR spatial hit-testing is unavailable on this browser; camera passthrough calibration and true-to-scale 3D inspection are available.';
  } else if (!isSecureContext) {
    reason = 'Camera and WebXR APIs require HTTPS or localhost.';
  }

  return {
    isSecureContext,
    webXRSupported,
    immersiveARSupported,
    cameraApiSupported,
    recommendedMode,
    reason,
  };
}
