import WatermarkShape from "./WatermarkShape";

export default function ChallengeBoard({
  image,
  lockedPosition,
  targetSize = 240,
  gridSize,
  sectors,
  selectedSectorIds,
  onToggleSector,
  className = "",
  style,
}) {
  if (!image) {
    return null;
  }

  const { top = 50, left = 50 } = lockedPosition ?? {};
  const safeTargetSize = Math.max(Number(targetSize) || 0, 200);
  const halfTargetSize = safeTargetSize / 2;
  const constrainedTop = `clamp(${halfTargetSize}px, ${top}%, calc(100% - ${halfTargetSize}px))`;
  const constrainedLeft = `clamp(${halfTargetSize}px, ${left}%, calc(100% - ${halfTargetSize}px))`;

  return (
    <div className={`flex h-full flex-col gap-6 ${className}`} style={style}>
      <div className="relative flex-1 overflow-hidden  border border-slate-800 bg-slate-900 shadow-2xl">
        <img
          src={image}
          alt="Captured selfie snapshot"
          className="h-full w-full object-cover"
        />

        {lockedPosition ? (
          <div
            className="absolute -translate-x-1/2 -translate-y-1/2 border-2 border-cyan-300/80 bg-slate-950/20 backdrop-blur-sm"
            style={{
              width: `${safeTargetSize}px`,
              height: `${safeTargetSize}px`,
              top: constrainedTop,
              left: constrainedLeft,
            }}
          >
            <div
              className="absolute inset-0 grid"
              style={{
                gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
                gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
              }}
            >
              {sectors.map((sector) => {
                const isSelected = selectedSectorIds.includes(sector.id);
                return (
                  <button
                    key={sector.id}
                    type="button"
                    onClick={() => onToggleSector(sector.id)}
                    className={`relative border border-white/10 transition focus:outline-none ${
                      isSelected
                        ? "bg-cyan-400/20 ring-1 ring-cyan-300"
                        : "bg-transparent hover:bg-white/10"
                    }`}
                    aria-label={`Sector ${sector.id}`}
                  >
                    {sector.hasWatermark ? (
                      <div className="pointer-events-none flex items-center justify-center">
                        <WatermarkShape
                          shape={sector.shape}
                          tint={sector.tint}
                        />
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
