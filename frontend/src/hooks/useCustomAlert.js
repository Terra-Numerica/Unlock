import { useCallback, useEffect, useRef, useState } from "react";

// Message of the game shown for a few seconds. `level`: "info" | "success" | "warning" | "error".
export function useCustomAlert() {
  const [customAlert, setCustomAlert] = useState({
    show: false,
    message: "",
    level: "info",
    duration: 3000,
  });
  const timer = useRef(null);

  const triggerAlert = useCallback((message, level = "info", duration = 3000) => {
    clearTimeout(timer.current);
    // a new key restarts the countdown bar when a message follows another one
    setCustomAlert((prev) => ({ show: true, message, level, duration, key: (prev.key ?? 0) + 1 }));
    timer.current = setTimeout(() => {
      setCustomAlert((prev) => ({ ...prev, show: false }));
    }, duration);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { customAlert, triggerAlert };
}
