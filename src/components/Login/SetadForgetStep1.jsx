// src/components/Login/ExpertForgotStep1.jsx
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
    username: Yup.string().required("نام کاربری الزامی است"),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است")
      .test("captcha-match", "کد امنیتی نادرست است", (value) => {
        if (!captchaWord) return false;
        return normalizeDigits(value || "") === normalizeDigits(captchaWord);
      }),
  });

const SetadForgotStep1 = ({ onSuccess }) => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");

  const initialValues = {
    username: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      console.log("Forgot step 1:", values);
      // اینجا درخواست ارسال کد به موبایل را به بک‌اند می‌فرستی
      onSuccess && onSuccess(values.username);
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
                  بازیابی رمز عبور - مرحله ۱
                </span>
              </div>
            </div>

            <div className="mb-[40px] mt-[70px] mx-[25px] flex flex-col gap-3">
              <p className="text-[14px] font-IRANYekanMedium mb-2">
                نام کاربری خود را وارد کنید تا کد تایید به شماره موبایل ثبت شده
                ارسال شود.
              </p>

              <MainInput2
                label="نام کاربری"
                holder="مثلاً user123"
                value={values.username}
                onChange={(e) => setFieldValue("username", e.target.value)}
                error={touched.username && !!errors.username}
                errorText={errors.username}
              />

              <div className="flex flex-col items-center mt-4">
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
                {isSubmitting ? "در حال ارسال کد..." : "ارسال کد تایید"}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SetadForgotStep1;
