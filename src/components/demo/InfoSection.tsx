import {
  AlertTriangleIcon,
  CircleCheckIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
} from "../ui/Icons";

const INFO_ITEMS = [
  {
    title: "Reusable Error Boundary",
    description:
      "Works like a safety net around the preview box only—if it breaks, the rest of the page stays intact and usable.",
    icon: <ShieldCheckIcon size={18} />,
  },
  {
    title: "Controlled Failure Simulation",
    description:
      "Simulate Error triggers a real React rendering error inside ProtectedContent so you can see genuine crash capture in action.",
    icon: <AlertTriangleIcon size={18} />,
  },
  {
    title: "Safe Recovery",
    description:
      "Try Again clears the fault first and then remounts your selected dataset, preventing repeat crash loops without a browser reload.",
    icon: <RefreshCwIcon size={18} />,
  },
  {
    title: "Runtime Input Validation",
    description:
      "Checks incoming mock data before rendering so missing, empty, or malformed values show helpful messages instead of breaking.",
    icon: <CircleCheckIcon size={18} />,
  },
];

export function InfoSection() {
  return (
    <section
      className="info-section"
      aria-labelledby="architecture-info-heading"
    >
      <div className="info-section__header">
        <h2 id="architecture-info-heading" className="info-section__title">
          How This Prototype Works
        </h2>
        <p className="info-section__subtitle">
          A quick guide to what each part of this error-recovery demo does.
        </p>
      </div>

      <div className="info-grid">
        {INFO_ITEMS.map((item) => (
          <article key={item.title} className="info-card">
            <div className="info-card__icon" aria-hidden="true">
              {item.icon}
            </div>
            <h3 className="info-card__title">{item.title}</h3>
            <p className="info-card__description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
