import React, { useState, useContext } from "react";
import { AuthContext } from "../../context/Auth";
import { NormalButton } from "../../component/common/button";
import InputBox from "../../component/common/inputBox";
import { useForm } from "react-hook-form";
import { emailIcon } from "../../constants/imageConstants";
import { passwordIcon } from "../../constants/imageConstants";
import { useNavigate } from "react-router-dom";
import { userLogin } from "../../api/Login";
import { DASHBOARD_PATH } from "../../constants/url";
import { login } from "../../redux/slice/authSlice";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "../../redux/service/authApi";
const LoginComp = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm();

  //const { login } = useContext(AuthContext);

  //const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loginUser, { isLoading }] = useLoginMutation();

  const onSubmit = async (data) => {
    console.log(data, "data");
    //setLoading(true);
    setErrorMsg("");
    try {
      const response = await loginUser(data).unwrap();
      console.log(response, "response");

      if (response?.token) {
        dispatch(login(response?.token));
        navigate(DASHBOARD_PATH);
      } else {
        setErrorMsg("Invalid login response");
      }
    } catch (error) {
      setErrorMsg("Login failed. Please check your credentials.");
    } finally {
      //setLoading(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <h3>Sign In</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-4">
          <InputBox
            tittleLabel={"User Name"}
            type="text"
            name={"username"}
            placeholder={"Enter User Name"}
            register={register}
            rules={{
              required: "User Name is required",
            }}
            leftIcon={emailIcon}
          />
        </div>

        <div className="mb-4">
          <InputBox
            tittleLabel={"Password"}
            type="password"
            name={"password"}
            placeholder={"Enter Password"}
            register={register}
            rules={{
              required: "Password is required",
            }}
            leftIcon={passwordIcon}
            isPassword={true}
            //rightIcon={}
          />
        </div>

        {errorMsg && <div className="alert alert-danger py-2">{errorMsg}</div>}
        <NormalButton
          type="submit"
          className="w-100 mt-3 rounded-pill"
          loading={isLoading}
          disabled={isLoading}
        >
          Sign in
        </NormalButton>
      </form>
    </div>
  );
};

export default LoginComp;
