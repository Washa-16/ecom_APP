import React from "react";

const Loader = ({
  text = "Loading...",
  size = "sm",
  className = "",
  overlay = false,
}) => {
  if (overlay) {
    return (
      <div
        className="position-fixed d-flex justify-content-center align-items-center top-0 start-0 w-100 h-100 bg-light bg-opacity-75"
        style={{ zIndex: 1050 }}
      >
        <div className="text-center">
          <div
            className={`spinner-border spinner-border-${size}`}
            role="status"
          ></div>
          <div className="mt-2">{text}</div>
        </div>
      </div>
    );
  }
  return (
    <>
      <span
        className={`spinner-border spinner-border-${size} me-2 ${className}`}
        role="status"
      ></span>
      {text}
    </>
  );
};

export default Loader;
