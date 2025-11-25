import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ChallengeStep from "../ChallengeStep";

const baseChallenge = {
  gridSize: 2,
  sectors: [
    { id: "s1", hasWatermark: true, shape: "circle", tint: "teal" },
    { id: "s2", hasWatermark: true, shape: "triangle", tint: "amber" },
    { id: "s3", hasWatermark: false, shape: "square", tint: "blue" },
    { id: "s4", hasWatermark: false, shape: "diamond", tint: "pink" },
  ],
  correctSectorIds: ["s1", "s2"],
  targetShape: "circle",
  targetTint: "teal",
};

const baseProps = {
  stageHeight: 480,
  snapshot: "data:image/png;base64,test",
  lockedPosition: { top: 50, left: 50 },
  targetSize: 240,
  challenge: baseChallenge,
  onResult: jest.fn(),
};

describe("Tests the ChallengeStep component", () => {
  it("renders nothing when snapshot or challenge is missing", () => {
    const { rerender } = render(
      <ChallengeStep stageHeight={400} snapshot={null} challenge={null} />
    );
    expect(screen.queryByRole("button", { name: /validate/i })).toBeNull();

    rerender(
      <ChallengeStep stageHeight={400} snapshot="img" challenge={null} />
    );
    expect(screen.queryByRole("button", { name: /validate/i })).toBeNull();
  });

  it("enables validation and reports success when correct sectors are selected", async () => {
    const onResult = jest.fn();

    render(<ChallengeStep {...baseProps} onResult={onResult} />);

    const validateButton = screen.getByRole("button", { name: /validate/i });
    expect(validateButton).toBeDisabled();

    const sectorOne = screen.getByLabelText(/sector s1/i);
    const sectorTwo = screen.getByLabelText(/sector s2/i);
    await userEvent.click(sectorOne);
    await userEvent.click(sectorTwo);

    expect(validateButton).toBeEnabled();

    await userEvent.click(validateButton);

    expect(onResult).toHaveBeenCalledWith({
      didPass: true,
      targetShape: baseChallenge.targetShape,
      targetTint: baseChallenge.targetTint,
    });
  });

  it("reports failure when extra sectors are selected", async () => {
    const onResult = jest.fn();
    const challenge = {
      ...baseChallenge,
      correctSectorIds: ["s1"],
    };

    render(
      <ChallengeStep {...baseProps} challenge={challenge} onResult={onResult} />
    );

    const validateButton = screen.getByRole("button", { name: /validate/i });
    await userEvent.click(screen.getByLabelText(/sector s1/i)); // correct
    await userEvent.click(screen.getByLabelText(/sector s2/i)); // incorrect extra
    await userEvent.click(validateButton);

    expect(onResult).toHaveBeenCalledWith({
      didPass: false,
      targetShape: challenge.targetShape,
      targetTint: challenge.targetTint,
    });
  });
});
