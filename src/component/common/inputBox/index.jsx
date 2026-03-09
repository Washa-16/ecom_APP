import React, { useState } from "react";
import styles from "./inputBox.module.scss";

const InputBox = ({
  tittleLabel,
  name,
  placeholder,
  className = "",
  type = "text",
  value,
  disabled = false,
  onChange,
  leftIcon,
  rightIcon,
  rules,
  register,
  error,
  clearErrors,
  isPassword = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  return (
    <div className={`mb-3 ${className}`}>
      {tittleLabel && <label className="form-label">{tittleLabel}</label>}
      <div className="position-relative">
        { leftIcon && (
          <img src={leftIcon} alt="lock Icon" className={`position-absolute top-50 start-0 translate-middle-y ms-2 ${styles.leftIcon}`} />
        )}
        <input
          name={name}
          type={isPassword ? (isPasswordVisible ? "text" : "password") : type}
          placeholder={placeholder}
          className={`form-control ps-5 pe-5 ${error ? "is-invalid": ""}`}
          {...(register &&
            register(name, {
              ...rules,
              onchange: (e) => {
                if (clearErrors) {
                  clearErrors(name);
                }
              },
            }))}
        />
        {rightIcon && isPassword && (
          <img
            src={rightIcon}
            alt="Visibility Toggle"
            className={`position-absolute top-50 end-0 translate-middle-y me-2 ${styles.rightIcon}`}
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
          />
        )}
      </div>
      {error?.message && <p className="text-danger">{error.message}</p>}
    </div>
  );
};

export default InputBox;
