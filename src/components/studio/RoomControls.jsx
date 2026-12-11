import {
  Undo2,
  Redo2,
  RotateCcw,
  Save,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Smartphone,
} from 'lucide-react';

export default function RoomControls({
  canUndo,
  canRedo,
  previewMode,
  isFullscreen,
  onUndo,
  onRedo,
  onReset,
  onSave,
  onTogglePreview,
  onToggleFullscreen,
  onOpenAR,
}) {
  return (
    <div className="studio-toolbar" role="toolbar" aria-label="Studio Actions">
      <div className="studio-toolbar__group">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo last change"
        >
          <Undo2 size={15} />
          <span>Undo</span>
        </button>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo change"
        >
          <Redo2 size={15} />
          <span>Redo</span>
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onReset}
          title="Reset room items"
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </div>

      <div className="studio-toolbar__group">
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onTogglePreview}
        >
          {previewMode ? <EyeOff size={15} /> : <Eye size={15} />}
          <span>{previewMode ? 'Exit Preview' : 'Preview'}</span>
        </button>

        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onOpenAR}
        >
          <Smartphone size={15} />
          <span>AR Experience</span>
        </button>

        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={onToggleFullscreen}
          title="Toggle fullscreen studio"
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}</span>
        </button>

        <button type="button" className="btn btn--primary btn--sm" onClick={onSave}>
          <Save size={15} />
          <span>Save Design</span>
        </button>
      </div>
    </div>
  );
}
