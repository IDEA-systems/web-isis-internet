import React from "react";
const colors = ["var(--red)", "var(--green)", "var(--blue)", "var(--yellow)"];

export default function Preloader() {
  const [visible, setVisible] = React.useState(true);

  React.useEffect(() => {
    const startedAt = Date.now();

    const finishLoading = () => {
      const remainingTime = Math.max(0, 1600 - (Date.now() - startedAt));
      window.setTimeout(() => setVisible(false), remainingTime);
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => window.removeEventListener("load", finishLoading);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
      role="status"
      aria-label="Cargando"
    >
      <div className="flex items-center gap-3" aria-hidden="true">
        {colors.map((color, index) => (
          <span
            key={color}
            className="preloader-circle"
            style={{
              backgroundColor: color,
              animationDelay: `${index * 180}ms`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
