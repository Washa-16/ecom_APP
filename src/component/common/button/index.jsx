import Loader from "../loader";

export const NormalButton = ({
  children,
  variant = "primary",
  size = "",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn-outline-${variant} ${size ? `btn-${size}` : ""} ${className}`}
      disabled={disabled}
    >
      {loading ? <Loader /> : children}
    </button>
  );
};
