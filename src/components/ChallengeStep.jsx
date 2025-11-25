import { useEffect, useState } from "react";
import PrimaryButton from "./ui/PrimaryButton";
import ChallengeBoard from "./ChallengeBoard";

export default function ChallengeStep({
  stageHeight,
  snapshot,
  lockedPosition,
  targetSize,
  challenge,
  onResult,
}) {
  const [selectedSectors, setSelectedSectors] = useState([]);

  useEffect(() => {
    setSelectedSectors([]);
  }, [challenge]);

  if (!challenge || !snapshot) {
    return null;
  }

  const handleToggleSector = (sectorId) => {
    setSelectedSectors((prev) =>
      prev.includes(sectorId)
        ? prev.filter((id) => id !== sectorId)
        : [...prev, sectorId]
    );
  };

  const handleValidate = () => {
    const selectedSet = new Set(selectedSectors);
    const correctSet = new Set(challenge.correctSectorIds);
    const extraSelections = selectedSectors.filter(
      (id) => !correctSet.has(id)
    ).length;
    const missedSelections = challenge.correctSectorIds.filter(
      (id) => !selectedSet.has(id)
    ).length;
    const didPass = extraSelections + missedSelections === 0;

    onResult({
      didPass,
      targetShape: challenge.targetShape,
      targetTint: challenge.targetTint,
    });
  };

  return (
    <>
      <div className="w-full" style={{ height: stageHeight }}>
        <ChallengeBoard
          image={snapshot}
          lockedPosition={lockedPosition}
          targetSize={targetSize}
          gridSize={challenge.gridSize}
          sectors={challenge.sectors}
          selectedSectorIds={selectedSectors}
          onToggleSector={handleToggleSector}
          style={{ height: "100%" }}
          className="h-full"
        />
      </div>

      <div className="flex justify-center items-center gap-4">
        <PrimaryButton
          disabled={!selectedSectors.length}
          onClick={handleValidate}
        >
          Validate
        </PrimaryButton>
      </div>
    </>
  );
}
