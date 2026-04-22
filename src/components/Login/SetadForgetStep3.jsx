// src/components/Login/ExpertForgotStep3.jsx
import React, { useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";
import MainInput2 from "../Main/MainInput";
import { Reload } from "../../assets/icons";

const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

const buildValidationSchema = (captchaWord) =>
  Yup.object().shape({
    newPassword: Yup.string()
      .min(6, "رمز عبور حداقل ۶ کاراکتر باشد")
      .required("رمز عبور جدید الزامی است"),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], "تکرار رمز یکسان نیست")
      .required("تکرار رمز عبور الزامی است"),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است")
      .test("captcha-match", "کد امنیتی نادرست است", (value) => {
        if (!captchaWord) return false;
        return normalizeDigits(value || "") === normalizeDigits(captchaWord);
      }),
  });

const SetadForgotStep3 = ({ onSuccess }) => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");

  const initialValues = {
    newPassword: "",
    confirmPassword: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      console.log("Forgot step 3:", values);
      // اینجا رمز جدید را به بک‌اند می‌فرستی
      onSuccess && onSuccess();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={buildValidationSchema(captchaWord)}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isSubmitting, setFieldValue }) => (
        <Form>
          <div className="rounded-2xl bg-white shadow-mainBlueButtonShadow h-fit">
            <div className="yellow-header-wrapper">
              <div className="yellow-header">
                <span className="text-[18px] text-white font-IRANYekanExtra">
                  بازیابی رمز عبور - مرحله ۳
                </span>
              </div>
            </div>

            <div className="mb-[40px] mt-[70px] mx-[25px] flex flex-col gap-3">
              <MainInput2
                label="رمز عبور جدید"
                type="password"
                holder="رمز عبور جدید را وارد کنید"
                value={values.newPassword}
                onChange={(e) =>
                  setFieldValue("newPassword", e.target.value)
                }
                error={touched.newPassword && !!errors.newPassword}
                errorText={errors.newPassword}
              />

              <MainInput2
                label="تکرار رمز عبور جدید"
                type="password"
                holder="دوباره رمز عبور را وارد کنید"
                value={values.confirmPassword}
                onChange={(e) =>
                  setFieldValue("confirmPassword", e.target.value)
                }
                error={touched.confirmPassword && !!errors.confirmPassword}
                errorText={errors.confirmPassword}
              />

              {/* کپچا */}
              <div className="flex flex-col items-center mt-3">
                <div className="w-full flex p365:flex-col-reverse items-end justify-center gap-1">
                  <div className="flex-1 p365:w-full">
                    <MainInput2
                      label="کد امنیتی"
                      holder="مثلاً *****"
                      value={values.captchaInput}
                      onKeyPress={(e) => {
                        if (e.key === " ") e.preventDefault();
                      }}
                      onChange={(e) =>
                        setFieldValue("captchaInput", e.target.value)
                      }
                      error={touched.captchaInput && !!errors.captchaInput}
                      errorText={errors.captchaInput}
                    />
                  </div>

                  <div className="flex p365:w-full items-center gap-2 captcha">
                    <Captcha
                      ref={captchaRef}
                      className="flex"
                      setWord={setCaptchaWord}
                      reloadText=""
                      persianChars={true}
                      fontFamily={"IRANYekanBold"}
                      backgroundColor={"#33658A"}
                      fontColor="#fff"
                      border="1px solid #000"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        captchaRef.current &&
                        captchaRef.current.initializeCaptcha()
                      }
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
                className="mt-6 w-full h-[48px] mb-[20px] bg-mainBlue shadow-mainBlueButtonShadow text-white rounded-lg text-lg font-IRANYekanBold"
              >
                {isSubmitting ? "در حال ثبت..." : "ثبت رمز عبور جدید"}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SetadForgotStep3;
