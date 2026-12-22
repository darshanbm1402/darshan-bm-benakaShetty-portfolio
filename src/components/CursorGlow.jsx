import { useEffect, useRef } from "react";
import "./CursorGlow.css";

const CursorGlow = () => {
  const glowRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate3d(
        ${event.clientX}px,
        ${event.clientY}px,
        0
      )`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
    };
  }, []);

  return <div ref={glowRef} className="cursor-glow" />;
};

export default CursorGlow;