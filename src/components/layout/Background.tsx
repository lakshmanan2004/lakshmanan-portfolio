/** Fixed ambient backdrop: two slow-drifting blue light fields and a faint dot grid. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <img
        src="/portfolio-img.png"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center opacity-[0.2] dark:opacity-[0.28]"
      />
      <div
        className="absolute inset-0"
        style={{ background: "color-mix(in srgb, var(--bg) 56%, transparent)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/35 via-transparent to-bg/80" />
      <div className="grain absolute inset-0 opacity-70" />
      <div
        className="orb-a absolute -left-[12%] -top-[18%] h-[60vmax] w-[60vmax] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, var(--orb-a), transparent 65%)" }}
      />
      <div
        className="orb-b absolute -bottom-[25%] -right-[15%] h-[55vmax] w-[55vmax] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--orb-b), transparent 65%)" }}
      />
    </div>
  );
}
