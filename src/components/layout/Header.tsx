import { CreareMindLogo } from "../ui/Icons";

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="brand">
          <div className="brand__logo" aria-hidden="true">
            <CreareMindLogo size={38} />
          </div>
          <div className="brand__text">
            <span className="brand__name">
              Creare Mind <span className="brand__divider" aria-hidden="true">·</span>{" "}
              <span className="brand__product">Recovery UI</span>
            </span>
            <span className="brand__subtitle">
              Error Boundary Prototype
            </span>
          </div>
        </div>

        <div className="header-badges">
          <span className="intern-pill">
            <span className="intern-pill__avatar" aria-hidden="true">
              S
            </span>
            <span>Saranya · Intern</span>
          </span>
          <span className="env-badge">
            <span className="env-badge__dot" aria-hidden="true" />
            <span>Demo Environment</span>
          </span>
        </div>
      </div>
    </header>
  );
}
