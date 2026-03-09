import { useInView } from "../hooks/useInView";

// ── Glass Card ──────────────────────────────────────────────────────────────
export const Card = ({ children, className = "", style = {}, onClick }) => (
  <div
    onClick={onClick}
    style={{
      background: "rgba(255,255,255,0.04)",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(139,124,246,0.2)",
      borderRadius: 20,
      padding: 24,
      transition: "all 0.3s cubic-bezier(.4,0,.2,1)",
      cursor: onClick ? "pointer" : "default",
      ...style,
    }}
    onMouseEnter={e => { if (onClick) e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.borderColor = "rgba(139,124,246,0.5)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "rgba(139,124,246,0.2)"; }}
    className={className}
  >
    {children}
  </div>
);

// ── Button ──────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, ghost, sm, disabled, type = "button" }) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    style={{
      background: ghost ? "transparent" : "linear-gradient(135deg,#8B7CF6,#c084fc)",
      color: ghost ? "#8B7CF6" : "#fff",
      border: ghost ? "1px solid #8B7CF6" : "none",
      borderRadius: 50,
      padding: sm ? "8px 20px" : "12px 28px",
      fontSize: sm ? 13 : 14,
      fontWeight: 600,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "inherit",
      opacity: disabled ? 0.5 : 1,
      transition: "all 0.22s",
      boxShadow: ghost ? "none" : "0 4px 20px rgba(139,124,246,0.4)",
      letterSpacing: 0.3,
    }}
    onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-2px) scale(1.03)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ""; }}
  >
    {children}
  </button>
);

// ── Input ───────────────────────────────────────────────────────────────────
export const Input = ({ label, ...props }) => (
  <div>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#a090c0", marginBottom: 6, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</label>}
    <input
      {...props}
      style={{
        width: "100%", padding: "11px 16px", borderRadius: 12, fontSize: 14,
        background: "rgba(255,255,255,0.06)", border: "1px solid rgba(139,124,246,0.25)",
        color: "#e8e0f0", outline: "none", fontFamily: "inherit",
        transition: "border-color 0.2s", ...props.style,
      }}
      onFocus={e => { e.target.style.borderColor = "#8B7CF6"; e.target.style.boxShadow = "0 0 0 3px rgba(139,124,246,0.15)"; }}
      onBlur={e => { e.target.style.borderColor = "rgba(139,124,246,0.25)"; e.target.style.boxShadow = "none"; }}
    />
  </div>
);

// ── Select ──────────────────────────────────────────────────────────────────
export const Select = ({ label, children, ...props }) => (
  <div>
    {label && <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#a090c0", marginBottom: 6, letterSpacing: 0.5, textTransform: "uppercase" }}>{label}</label>}
    <select
      {...props}
      style={{
        width: "100%", padding: "11px 16px", borderRadius: 12, fontSize: 14,
        background: "#1a0f2e", border: "1px solid rgba(139,124,246,0.25)",
        color: "#e8e0f0", outline: "none", fontFamily: "inherit", cursor: "pointer",
      }}
    >
      {children}
    </select>
  </div>
);

// ── Badge ───────────────────────────────────────────────────────────────────
export const Badge = ({ children, color = "#8B7CF6" }) => (
  <span style={{ background: color + "20", color, border: `1px solid ${color}40`, borderRadius: 50, padding: "3px 12px", fontSize: 12, fontWeight: 600, whiteSpace: "nowrap" }}>
    {children}
  </span>
);

// ── Fade-in on scroll ────────────────────────────────────────────────────────
export const Fade = ({ children, delay = 0, up = true }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "none" : up ? "translateY(28px)" : "scale(0.97)",
      transition: `opacity 0.65s ${delay}s, transform 0.65s ${delay}s cubic-bezier(.4,0,.2,1)`,
    }}>
      {children}
    </div>
  );
};

// ── Section heading ──────────────────────────────────────────────────────────
export const SectionHead = ({ title, sub }) => (
  <div style={{ marginBottom: 36, textAlign: "center" }}>
    <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.6rem,4vw,2.4rem)", color: "#fff", marginBottom: 8 }}>{title}</h2>
    {sub && <p style={{ color: "#9080b0", fontSize: 15 }}>{sub}</p>}
  </div>
);

// ── Error / info pill ────────────────────────────────────────────────────────
export const Pill = ({ children, type = "info" }) => {
  const colors = { info: "#8B7CF6", error: "#f87171", success: "#4ade80" };
  return (
    <div style={{ background: colors[type] + "18", border: `1px solid ${colors[type]}40`, borderRadius: 10, padding: "10px 16px", color: colors[type], fontSize: 13, fontWeight: 500 }}>
      {children}
    </div>
  );
};
