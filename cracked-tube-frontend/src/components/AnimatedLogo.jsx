import React from "react";

const PRIMARY_LOGO_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F153ab118d3004293965336a4bd2a5954%2F9bb1dd4ecfb7444bbe49507c5edf8dfd?format=webp&width=800&height=1200";
const SECONDARY_LOGO_URL =
  "https://cdn.builder.io/api/v1/image/assets%2F153ab118d3004293965336a4bd2a5954%2F1de18c66e6b64e9bbfcf606c4d7d47b1?format=webp&width=800&height=1200";

const joinClasses = (...classes) => classes.filter(Boolean).join(" ");

const AnimatedLogo = ({
  variant = "full",
  showLabel = false,
  className = "",
  labelClassName = "",
  alt = "CrackedTube logo",
}) => {
  const isIcon = variant === "icon";

  return (
    <div
      className={joinClasses(
        "cracked-logo",
        isIcon ? "cracked-logo--icon" : "cracked-logo--full",
        showLabel ? "cracked-logo--with-label" : "",
        className,
      )}
    >
      <span className="sr-only">{alt}</span>

      <div className={isIcon ? "cracked-logo__icon-shell" : "cracked-logo__full-shell"} aria-hidden="true">
        <div className="cracked-logo__stage">
          <img
            src={PRIMARY_LOGO_URL}
            alt=""
            className="cracked-logo__layer cracked-logo__layer--primary"
            draggable="false"
          />
          <img
            src={SECONDARY_LOGO_URL}
            alt=""
            className="cracked-logo__layer cracked-logo__layer--secondary"
            draggable="false"
          />
          <span className="cracked-logo__glow" />
        </div>
      </div>

      {showLabel ? (
        <span
          className={joinClasses(
            "app-text-primary hidden text-xl font-bold tracking-tight sm:block",
            labelClassName,
          )}
        >
          CrackedTube
        </span>
      ) : null}
    </div>
  );
};

export default AnimatedLogo;
