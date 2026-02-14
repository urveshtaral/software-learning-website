import { useEffect } from "react";

export default function ScrollUp() {
  useEffect(() => {
    const el = document.scrollingElement || document.documentElement;
    el.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return null;
}
