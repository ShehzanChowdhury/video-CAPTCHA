import { useCallback, useEffect, useRef, useState } from "react";

export function useCameraStream({ facingMode = "user", isActive = true } = {}) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);
  const [restartToken, setRestartToken] = useState(0);

  const stopTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const stop = useCallback(() => {
    stopTracks();
    setStatus("stopped");
  }, [stopTracks]);

  const restart = useCallback(() => {
    setRestartToken((token) => token + 1);
  }, []);

  useEffect(() => {
    if (!isActive) {
      stop();
      return undefined;
    }

    let isMounted = true;
    let localStream;

    async function initialize() {
      if (!navigator?.mediaDevices?.getUserMedia) {
        setStatus("error");
        setError(new Error("Camera access is not supported on this device."));
        return;
      }

      setStatus("requesting");
      setError(null);
      stopTracks();

      try {
        localStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
          audio: false,
        });

        if (!isMounted) return;

        streamRef.current = localStream;

        if (videoRef.current) {
          videoRef.current.srcObject = localStream;
          if (typeof videoRef.current.play === "function") {
            try {
              await videoRef.current.play();
            } catch {
              console.error("Something went worng");
            }
          }
        }

        setStatus("ready");
      } catch (err) {
        if (!isMounted) return;
        setError(err);
        setStatus("error");
      }
    }

    initialize();

    return () => {
      isMounted = false;
      if (localStream) {
        localStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [facingMode, isActive, restartToken, stop, stopTracks]);

  return { videoRef, status, error, stop, restart };
}
