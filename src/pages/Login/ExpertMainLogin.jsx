// src/pages/Login/MainLogin.jsx
import React, { useState } from "react";
import {
  MainHeader,
  LoginNavbar,
  LoginForm,
  InfoBox,
  BottomBox,
  SetadLoginForm
} from "../../components";
import { useNavigate } from "react-router-dom";
const ExpertMainLogin = () => {
  const [loginType, setLoginType] = useState("user"); // user | expert
  const navigate = useNavigate();
  const handleForgotExpertPassword = () => {
    console.log('n')
    navigate("/forgetPass"); // آدرس روت بازیابی رمز کارشناسان

  };
  return (
    <>
      <MainHeader />
      <div className="c550:hidden">
        <LoginNavbar />
      </div>

      <div className="px-[100px] lg:px-[20px] py-[25px] grid grid-cols-3 gap-6 h-screen">
        <div className="col-span-1 lg:col-span-3">

          <SetadLoginForm />

        </div>

        <div className="col-span-2 lg:col-span-3">
          <InfoBox />
        </div>
      </div>

      <BottomBox />
    </>
  );
};

export default ExpertMainLogin;
