export default function Toggle({ mode, setMode }) {
  const options = [
    { id: "single", label: "Single Mode" },
    { id: "couple", label: "Couple Mode" },
  ];

  return (
    <div className="mode-switch" aria-label="Select store mode" role="group">
      <span
        aria-hidden="true"
        className={`mode-switch__thumb ${
          mode === "couple" ? "is-couple" : ""
        }`}
      />

      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={mode === option.id}
          className={mode === option.id ? "is-active" : ""}
          onClick={() => setMode(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
