export default function Orbs() {
  return (
    <>
      <style>{`
        @keyframes driftA { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,20px) scale(1.08)} }
        @keyframes driftB { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-20px,30px) scale(0.94)} }
        @keyframes driftC { 0%,100%{transform:translate(0,0)} 50%{transform:translate(15px,-25px)} }
        @keyframes gridPulse { 0%,100%{opacity:0.3} 50%{opacity:0.6} }
      `}</style>

      {/* Gradient orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 600, height: 600, top: "-15%", left: "-10%", borderRadius: "50%", background: "radial-gradient(circle,rgba(139,124,246,0.18),transparent 65%)", animation: "driftA 8s ease-in-out infinite" }} />
        <div style={{ position: "absolute", width: 500, height: 500, bottom: "-10%", right: "-8%", borderRadius: "50%", background: "radial-gradient(circle,rgba(192,132,252,0.14),transparent 65%)", animation: "driftB 10s ease-in-out infinite" }} />
        <div style={{ position: "absolute", width: 350, height: 350, top: "45%", left: "42%", borderRadius: "50%", background: "radial-gradient(circle,rgba(244,114,182,0.1),transparent 65%)", animation: "driftC 12s ease-in-out infinite" }} />

        {/* Dot grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(139,124,246,0.25) 1px,transparent 1px)",
          backgroundSize: "36px 36px",
          animation: "gridPulse 6s ease-in-out infinite",
        }} />
      </div>
    </>
  );
}
