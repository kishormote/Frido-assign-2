import Toggle from "./Toggle";

export default function Navbar({ mode, setMode }) {
  const subtitle =
    mode === "couple"
      ? "Quick switch styling for shared gifting discovery"
      : "Formal storefront styling for focused self-gifting";

  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand__mark">{mode === "couple" ? "02" : "01"}</span>
        <div>
          <p className="brand__title">Valentine Store</p>
          <span className="brand__subtitle">{subtitle}</span>
        </div>
      </div>

      <Toggle mode={mode} setMode={setMode} />
    </header>
  );
}
