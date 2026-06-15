// src/components/Auth/ExpertLoginForm.jsx
import React, { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "universal-cookie";
import { axiosReq } from "../../commons/axiosReq";
import MainInput2 from "../Main/MainInput";
import { Reload } from "../../assets/icons";
import { apiUrl } from "../../commons/inFormTypes";
import Eye from "../../assets/icons/UserIcon/Eye";

// نرمال‌سازی ارقام فارسی/عربی به انگلیسی
const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

const buildValidationSchema = () =>
  Yup.object().shape({
    username: Yup.string().trim().required("نام کاربری الزامی است"),
    password: Yup.string()
      .trim()
      .required("رمز عبور الزامی است")
      .min(6, "رمز عبور حداقل ۶ کاراکتر باشد"),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است"),
  });

const SetadLoginForm = ({ onForgotPassword }) => {
  const navigate = useNavigate();

  const [captchaData, setCaptchaData] = useState(null); // { id, imageData, ... }

  const [reCap, setRecap] = useState(false);

  const initialValues = {
    username: "",
    password: "",
    captchaInput: "",
  };


  const getCaptcha = async () => {
    try {
      const res = await axiosReq("Captcha/generate", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        setCaptchaData(res.data.data);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };
  useEffect(() => {
    getCaptcha();
  }, [reCap]);



  const onSubmit = async (values, { setSubmitting, setFieldError }) => {
    try {
      const capId = captchaData?.id;
      if (!capId) {
        setFieldError("captchaInput", "کپچا هنوز دریافت نشده. دوباره تلاش کنید.");
        return;
      }

      const payload = {
        Username: values.username,
        Password: values.password,
        Captcha: values.captchaInput,
        CaptchaId: capId,
      };

      const res = await axiosReq("auth/ExpertLogin", "post", payload);

      if (res?.status === 200) {

        // const warningRes = await axiosReq("expert/NearDeadlineCount", "get");

        // const warningCount = warningRes?.data?.data ?? 0;
        let footerData = null;
        const footerRes = await axiosReq("user/FooterProps", "get");
        if ((footerRes?.status === 200 || footerRes?.status === 204)) {
          footerData = footerRes?.data?.data ?? null;
        } else {
          console.warn("Unexpected API structure:", footerRes);
        }

        const cookies = new Cookies();

        const body = res?.data?.data;
        const token = body?.token;
        const role = body?.role;
        const ostanCode = body?.ostanCode;

        if (!token) {
          setFieldError("password", "نام کاربری یا رمز عبور اشتباه است");
          setRecap((x) => !x);
          return;
        }

        cookies.set("token", token, {
          path: "/",
          secure: window.location.protocol === "https:",
          sameSite: "Strict",
        });

        if (role) {
          cookies.set("Role", role, {
            path: "/",
            secure: window.location.protocol === "https:",
            sameSite: "Strict",
          });
        }

        // cookies.set("Warning", warningCount, {
        //   path: "/",
        //   secure: window.location.protocol === "https:",
        //   sameSite: "Strict",
        // });
        console.log("footerData", footerData);
        cookies.set("FooterData", JSON.stringify(footerData), {
          path: "/",
          secure: window.location.protocol === "https:",
          sameSite: "Strict",
        });

        if (ostanCode) {
          cookies.set("ostanCode", ostanCode, {
            path: "/",
            secure: window.location.protocol === "https:",
            sameSite: "Strict",
          });
          console.log("SET ostanCode:", cookies.get("ostanCode"));
        }
        if (role == "Setad") {
          navigate("/setad/dashboard", { replace: true });

        }
        else if (role == "HerasatOstani") {
          navigate("/security/dashboard", { replace: true });

        }
        else if (role == "Markazi") {
          navigate("/central/submittedAppeals", { replace: true });

        }
        else if (role == "Daryaie") {
          navigate("/daryayi/dashboard", { replace: true });

        }
        else if (role == "SuperAdmin") {
          navigate("/admin/dashboard", { replace: true });

        }
        else {

          navigate("/provincial/dashboard", { replace: true });
        }


        return;
      }

      setFieldError("captchaInput", "ورود ناموفق بود");
      setRecap((x) => !x);

    } catch (err) {
      const serverMsg =
        err?.message ||
        "خطا در ورود. لطفاً دوباره تلاش کنید.";

      setFieldError("password", serverMsg);
      setRecap((x) => !x);
    } finally {
      setSubmitting(false);
    }
  };


  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={buildValidationSchema()}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isSubmitting, setFieldValue }) => (
        <Form>
          <div className="rounded-2xl relative bg-white shadow-mainBlueButtonShadow h-fit">
            <div className="yellow-header-wrapper">
              <div className="yellow-header">
                <span className="text-[18px] text-white font-IRANYekanExtra">
                  ورود همکاران
                </span>
              </div>
            </div>

            <div className="mb-[50px] mt-[70px] mx-[25px] flex flex-col gap-2">
              <MainInput2
                label="نام کاربری"
                holder="مثلاً username123"
                value={values.username}
                max={20}
                onChange={(e) =>
                  setFieldValue("username", (e.target.value || "").trim())
                }
                error={touched.username && !!errors.username}
                errorText={errors.username}
              />

              <MainInput2
                label="رمز عبور"
                holder="********"
                password
                leftIcon={<Eye />}
                value={values.password}

                min={8} max={12}
                onChange={(e) =>
                  setFieldValue("password", (e.target.value || "").trim())
                }
                error={touched.password && !!errors.password}
                errorText={errors.password}
              />

              <div className="flex flex-col items-center">
                <div className="w-full flex p365:flex-col-reverse items-end justify-center gap-1">
                  <div className="flex-1 p365:w-full">
                    <MainInput2
                      max={4}
                      onKeyPress={(event) => {

                        if (/[a-z]/.test(event.key)) {
                          event.preventDefault();
                        }
                        if (/[A-Z]/.test(event.key)) {
                          event.preventDefault();
                        }
                        if (event.key === " ") event.preventDefault();

                      }}
                      label={
                        <div className="flex items-center">
                          <p className="font-IRANYekanBold text-black text-[16px]">
                            کد امنیتی
                          </p>
                          <p className="font-IRANYekanBold text-black text-[10px] mr-[4px]">
                            (بدون فاصله وارد کنید)
                          </p>
                        </div>
                      }
                      holder="مثلاً *****"
                      value={values.captchaInput}

                      onChange={(e) =>
                        setFieldValue("captchaInput", e.target.value)
                      }
                      error={touched.captchaInput && !!errors.captchaInput}
                      errorText={errors.captchaInput}
                    />
                  </div>

                  <div
                    className={`flex p365:w-full items-center gap-2 captcha ${touched.captchaInput && !!errors.captchaInput
                      ? "pt-[22px]"
                      : ""
                      }`}
                  >
                    {captchaData?.imageData ? (
                      <img
                        src={`data:image/png;base64,${captchaData.imageData}`}
                        alt="captcha"
                        className="h-[48px]"
                      />
                    ) : (
                      <div className="h-[48px] flex items-center text-xs text-gray-500">
                        در حال دریافت کپچا...
                      </div>
                    )}

                    <button
                      type="button"
                      aria-label="بازنشانی کد امنیتی"
                      onClick={() => setRecap((x) => !x)}
                      className="px-0 h-[48px] py-2 rounded-md hover:bg-gray-50 active:scale-95 transition"
                    >
                      <Reload />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 w-full h-[48px] bg-mainBlue shadow-mainBlueButtonShadow text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
              >
                {isSubmitting ? "در حال پردازش..." : "ورود "}
              </button>

              <div className="mt-2 w-full flex justify-center">
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-[13px] font-IRANYekanMedium text-mainBlue underline"
                >
                  فراموشی رمز عبور
                </button>
              </div>

              <div className="mb-[35px]" />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SetadLoginForm;
