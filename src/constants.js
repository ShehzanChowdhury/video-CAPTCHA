// App constants
export const TARGET_SIZE = 240;
export const GRID_SIZE = 5;
export const MAX_ATTEMPTS = 3;
export const STAGE_HEIGHT = "60vh";
export const BLOCKED_STORAGE_KEY = "blockedUser";

// Watermark shape paths
export const shapePaths = {
  triangle: {
    viewBox: "0 0 100 100",
    element: <polygon points="50,10 95,90 5,90" />,
  },
  square: {
    viewBox: "0 0 100 100",
    element: <rect x="15" y="15" width="70" height="70" />,
  },
  circle: {
    viewBox: "0 0 100 100",
    element: <circle cx="50" cy="50" r="35" />,
  },
};

// Watermark tint styles
export const tintStyles = {
  red: "fill-rose-400/80 drop-shadow-[0_0_12px_rgba(248,113,113,0.45)]",
  green: "fill-emerald-400/80 drop-shadow-[0_0_12px_rgba(52,211,153,0.45)]",
  blue: "fill-sky-400/80 drop-shadow-[0_0_12px_rgba(59,130,246,0.45)]",
};

// Result status copy
export const resultStatuses = {
  pass: {
    title: "CAPTCHA passed",
    message:
      "Your selections satisfied every rule for the requested watermark. You can safely continue the onboarding process.",
  },
  fail: {
    title: "Selections did not match",
    message:
      "Some of your selected sectors mismatched the requested watermark.",
  },
  blocked: {
    title: "Validation locked",
    message: "You have reached the maximum number of attempts.",
  },
};
