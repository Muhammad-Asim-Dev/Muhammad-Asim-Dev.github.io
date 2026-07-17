function BackgroundEffects() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="grid-background absolute inset-0 opacity-70" />

      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand-400/10 blur-3xl" />

      <div className="absolute -right-36 top-40 h-[30rem] w-[30rem] rounded-full bg-accent-500/10 blur-3xl" />

      <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/5 blur-3xl" />
    </div>
  );
}

export default BackgroundEffects;