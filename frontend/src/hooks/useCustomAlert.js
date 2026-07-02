import { useCallback, useState } from "react";

export function useCustomAlert() {
  const [customAlert, setCustomAlert] = useState({ show: false, message: "" });

  const triggerAlert = useCallback((msg) => {
    setCustomAlert({ show: true, message: msg });
    setTimeout(() => {
      setCustomAlert({ show: false, message: "" });
    }, 3000);
  }, []);

  return { customAlert, triggerAlert };
}
