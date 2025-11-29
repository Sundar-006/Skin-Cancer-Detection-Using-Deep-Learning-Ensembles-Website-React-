export default function DarkModeToggle({ checked, onToggle }) {
  return (
    <button
      type="button"
      className={`dark-toggle ${checked ? "dark" : ""}`}
      onClick={onToggle}
      aria-pressed={checked}
      aria-label="Toggle dark mode"
    >
      <span className="dark-toggle__icon" aria-hidden="true">
        {checked ? "🌙" : "☀️"}
      </span>
      <span className="dark-toggle__thumb" />
    </button>
  );
}
