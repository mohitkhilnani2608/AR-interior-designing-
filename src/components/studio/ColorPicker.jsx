export default function ColorPicker({
  label = 'Finish & Colour',
  colors = [],
  selectedHex,
  onSelectColor,
}) {
  return (
    <div className="field">
      <span className="field__label">{label}</span>
      <div className="swatch-row">
        {colors.map((c) => {
          const active = selectedHex?.toLowerCase() === c.hex.toLowerCase();
          return (
            <button
              key={c.hex}
              type="button"
              className={`swatch${active ? ' is-selected' : ''}`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-label={`Set colour to ${c.name}`}
              aria-pressed={active}
              onClick={() => onSelectColor(c.hex)}
            />
          );
        })}
      </div>
    </div>
  );
}
