import React, { useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";

import MainInput2 from "../Main/MainInput";
import { Reload } from "../../assets/icons"


const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);


const buildValidationSchema = (captchaWord) =>
  Yup.object().shape({
    nationalCode: Yup.string()
      .transform((v) => normalizeDigits(v || "").trim())
      .required("کدملی الزامی است")
      .matches(/^\d{10}$/, "کدملی باید 10 رقم باشد"),
    trackingCode: Yup.string()
      .transform((v) => normalizeDigits(v || "").trim())
      .required("کد رهگیری الزامی است")
      .min(4, "کد رهگیری خیلی کوتاه است")
      .max(20, "کد رهگیری خیلی بلند است"),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است")
      .test("captcha-match", "کد امنیتی نادرست است", (value) => {
        if (!captchaWord) return false;
        return normalizeDigits(value || "") === normalizeDigits(captchaWord);
      }),
  });

const LoginForm = ({onSwitchToExpert }) => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");

  const initialValues = {
    nationalCode: "",
    trackingCode: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting }) => {
    try {
  
      console.log("submit values:", values);

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={buildValidationSchema(captchaWord)}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isSubmitting, setFieldValue }) => (
        <Form>
          <div className="rounded-2xl relative bg-white shadow-mainBlueButtonShadow h-fit">
       
            <div className="yellow-header-wrapper">
              <div className="yellow-header">
                <span className="text-[18px] text-white font-IRANYekanExtra">
                  ورود متقاضی
                </span>
              </div>
            </div>

        
            <div className="mb-[50px] mt-[70px] mx-[25px] flex flex-col gap-2">
   
              {/* <MainInput2
                label="کد ملی"
                holder="مثلاً ۰۰۳۲۳۴۵۶۷۸"
                value={values.nationalCode}
                max={10}
                min={10}
                onKeyPress={(e) => {
                  if (!/[0-9]/.test(e.key)) e.preventDefault();
                }}
                onChange={(e) =>
                  setFieldValue(
                    "nationalCode",
                    normalizeDigits(e.target.value)
                  )
                }
                error={touched.nationalCode && !!errors.nationalCode}
                errorText={errors.nationalCode}
              />

 
              <MainInput2
                label="کد رهگیری"
                holder="مثلاً ******"
                value={values.trackingCode}
                onKeyPress={(e) => {
             
                  if (!/[0-9]/.test(e.key)) e.preventDefault();
                }}
                onChange={(e) =>
                  setFieldValue(
                    "trackingCode",
                    normalizeDigits(e.target.value)
                  )
                }
                error={touched.trackingCode && !!errors.trackingCode}
                errorText={errors.trackingCode}
              />

         
              <div className=" flex flex-col items-center">
                <div className="w-full flex p365:flex-col-reverse items-end justify-center gap-1">
                  <div className="flex-1 p365:w-full">
                    <MainInput2
                      label={
                        <div className="flex items-center">
                          <p className="font-IRANYekanBold text-black text-[16px]">
                            کد امنیتی
                          </p>
                          <p className="font-IRANYekanBold text-black text-[10px] mr-[2px]">
                            (بدون فاصله وارد کنید)
                          </p>
                        </div>
                      }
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

                  <div
                    className={`flex p365:w-full items-center gap-2 captcha ${
                      touched.captchaInput && !!errors.captchaInput
                        ? "pt-[22px]"
                        : ""
                    }`}
                  >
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
                      aria-label="بازنشانی کد امنیتی"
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
              </div> */}

        <p className="font-IRANYekanMedium">در زمان پیاده سازی این صفحه حذف میشه و مستقیم لینک میشیم به SSO</p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 w-full h-[48px] mb-[35px] bg-mainBlue shadow-mainBlueButtonShadow text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
              >
                {isSubmitting ? "در حال پردازش..." : "ورود از طریق SSO "}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default LoginForm;
