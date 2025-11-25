export default function VideoPreview({
  videoRef,
  targetPosition = { top: 50, left: 50 },
  targetSize = 140,
  isLocked = false,
  height = "80vh",
  className = "",
  style,
}) {
  const { top, left } = targetPosition;
  const halfTargetSize = Number(targetSize) / 2 || 0;
  const constrainedTop = `clamp(${halfTargetSize}px, ${top}%, calc(100% - ${halfTargetSize}px))`;
  const constrainedLeft = `clamp(${halfTargetSize}px, ${left}%, calc(100% - ${halfTargetSize}px))`;
  const resolvedStyle = {
    ...(height ? { height } : {}),
    ...style,
  };

  return (
    <div
      className={`relative w-full overflow-hidden  border border-slate-800 bg-slate-900 shadow-2xl ${className}`}
      style={resolvedStyle}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="h-full w-full object-cover"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

      <div
        className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 border-2 ${
          isLocked ? "border-emerald-400" : "border-cyan-300 animate-pulse"
        }`}
        style={{
          width: `${targetSize}px`,
          height: `${targetSize}px`,
          top: constrainedTop,
          left: constrainedLeft,
        }}
      />
    </div>
  );
}
