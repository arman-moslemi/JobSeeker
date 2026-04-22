import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";
import Logo from "../../../assets/img/whiteLogo.png";
import { Reload } from "../../../assets/icons";
import { MainInput } from "../../index";
import axios from "axios";
import crypto from "crypto-js";
import { apiUrl } from "../../../commons/inFormTypes";
import Cookies from 'universal-cookie';

// --- helpers ---
const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

const validationSchema = (captchaWord) =>
  Yup.object().shape({
    nationalCode: Yup.string()
      .transform((v) => normalizeDigits(v || "").trim())
      .required("کدملی الزامی است")
      .matches(/^\d{10}$/, "کدملی باید 10 رقم باشد"),
    phoneNumber: Yup.string()
      .transform((v) => normalizeDigits(v || "").trim())
      .required("شماره تلفن همراه الزامی است")
      .matches(/^09\d{9}$/, "شماره تلفن همراه معتبر نیست"),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است")
    // .test("captcha-match", "کد امنیتی نادرست است", (value) => {
    //   if (!captchaWord) return false;
    //   return normalizeDigits(value || "") === normalizeDigits(captchaWord);
    // }),
  });

const UserTicketLogin = () => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");
  const navigate = useNavigate();
  const [reCap, setRecap] = useState(false);

  const initialValues = {
    nationalCode: "",
    phoneNumber: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting, resetForm, setFieldError }) => {
    try {
      // normalize just before submit too (defense in depth)
      const NationalCode = normalizeDigits(values.nationalCode).trim();
      const Mobile = normalizeDigits(values.phoneNumber).trim();
      const Cap = values.captchaInput; // the generated word
      const CapId = captchaWord.captchaId;

      const hash = crypto.SHA512(Cap).toString(); // hash of Cap (matches your SignupMain flow)
      const res = await axios.post(
        apiUrl + "Auth/SMS1",
        { NationalCode, Mobile, Cap, CapId },
        {
          headers: {
            // Authorization: `Bearer ${hash}`,
            "X-Frame-Options": "Deny",
            "X-Content-Type-Options": "nosniff",
            "X-XSS-Protection": "1; mode=block",
            "Referrer-Policy": "same-origin",
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
          },
        }
      );
      console.log(res)
      if (res?.status === 200 || res?.status === 204) {
        setSubmitting(false);
        navigate("/verify", {
          state: {
            NationalCode,
            Mobile,
            Cap,
          },
        });


      } else {
        setSubmitting(false);
        // surface server message if available
        setFieldError("captchaInput", res?.data || "خطایی رخ داده است");
        // refresh captcha on error
        if (captchaRef.current) captchaRef.current.initializeCaptcha();
      }
    } catch (err) {
      setSubmitting(false);
      setFieldError("captchaInput", "ارتباط با سرور برقرار نشد");
      if (captchaRef.current) captchaRef.current.initializeCaptcha();
      // optional: clear only captcha field on hard error
      resetForm({
        values: {
          ...values,
          captchaInput: "",
        },
      });
    }
  };
  const getCaptcha = async () => {
    try {
      const response = await axios.get(apiUrl + "Captcha/generate", {
        'X-Frame-Options': 'Deny',
        'X-Content-Type-Options': "nosniff",
        'X-XSS-Protection': "1; mode=block",
        "Referrer-Policy": "same-origin",
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"

      });
      console.log(555)
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        console.log(response.data)

        // setStatuses(response.data)
        // setSelectedBox(true)
        setCaptchaWord(response.data)
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };
  useEffect(() => {
    getCaptcha();
  }, [reCap]);
  return (
    <>
      <div className="bg-white w-[40%] xl:w-[80%] lg:w-[97%] mx-auto mt-[40px] font-IRANYekanBold rounded-[15px] shadow-semiShadow p-10 lg:p-2 text-center">
        <div className="flex justify-between">
          {/* <div className="flex justify-end">
          <Link
            to={"/karyabiLogin"}
            className="text-[15px] text-[#1844a8] border-b border-dashed border-b-[#1844a8]"
          >
            ورود به سایت کاریابی
          </Link>
        </div> */}
          <div className="flex justify-end">
            <Link
              to={"/expertLogin"}
              className="text-[15px] text-[#1844a8] border-b border-dashed border-b-[#1844a8]"
            >
              ورود کارشناس
            </Link>
          </div>
        </div>
        <img src={Logo} alt="لوگو" className="w-[150px] mx-auto mb-[20px]" />

        <span className="text-black text-center text-[25px] font-BTitr mt-[20px] block">
          ورود به درگاه پشتیبانی متقاضیان مجوز کاریابی
        </span>

        <Formik
          enableReinitialize
          initialValues={initialValues}
          validationSchema={validationSchema(captchaWord)}
          onSubmit={onSubmit}
        >
          {({ values, errors, touched, isSubmitting, setFieldValue }) => (
            <Form>
              {/* National Code */}
              <div className="mt-8 flex flex-col items-center">
                <div className="w-[100%]">
                  <MainInput
                    label={"کدملی"}
                    holder={"کد ملی (10 رقم)"}
                    value={values.nationalCode}
                    max={10}
                    min={10}
                    onKeyPress={(e) => {
                      // block non-digits (includes Persian letters/digits)
                      if (!/[0-9]/.test(e.key)) e.preventDefault();
                    }}
                    onChange={(e) =>
                      setFieldValue("nationalCode", normalizeDigits(e.target.value))
                    }
                    error={touched.nationalCode && !!errors.nationalCode}
                    errorText={errors.nationalCode}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="mt-8 p365:mt-4 flex flex-col items-center">
                <div className="w-[100%]">
                  <MainInput
                    label={"موبایل"}
                    holder={"09..."}
                    max={11}
                    min={11}
                    value={values.phoneNumber}
                    onKeyPress={(e) => {
                      if (!/[0-9]/.test(e.key)) e.preventDefault();
                    }}
                    onChange={(e) =>
                      setFieldValue("phoneNumber", normalizeDigits(e.target.value))
                    }
                    error={touched.phoneNumber && !!errors.phoneNumber}
                    errorText={errors.phoneNumber}
                  />
                </div>
              </div>

              {/* Captcha */}
              <div className="mt-6 flex flex-col items-center">
                <div className="w-[100%] flex p365:flex-col-reverse  items-end justify-center gap-3">
                  <div className="flex-1 p365:w-full ">
                    <MainInput
                      label={
                        <div className="flex items-center">
                          <p className="font-IRANYekanBold text-mainBlue text-[16px]">
                            کد امنیتی
                          </p>
                          <p className="font-IRANYekanBold text-mainBlue text-[10px] mr-[6px]">
                            (بدون فاصله وارد کنید)
                          </p>
                        </div>
                      }
                      holder={"مثلا ..."}
                      value={values.captchaInput}
                      onKeyPress={(e) => {
                        // allow Persian letters too (Captcha may generate Persian chars)
                        // but block spaces
                        if (e.key === " ") e.preventDefault();
                      }}
                      onChange={(e) => setFieldValue("captchaInput", e.target.value)}
                      error={touched.captchaInput && !!errors.captchaInput}
                      errorText={errors.captchaInput}
                    />
                  </div>

                  <div className={`flex p365:w-full items-center gap-2 captcha ${touched.captchaInput && !!errors.captchaInput ? "p-[22px]" : ""}`}>
                    {/* <Captcha
                      ref={captchaRef}
                      className="flex"
                      setWord={setCaptchaWord}
                      reloadText=""
                      persianChars={true}
                      fontFamily={"IRANSans"}
                      backgroundColor={"#0a2867"}
                      fontColor="#fff"
                      border="1px solid #000"
                    /> */}
                    <img
                      src={`data:image/png;base64,${captchaWord?.imageData}`}
                      alt="Base64"
                    // style={{ width: "200px", height: "auto" }}
                    />
                    <button
                      type="button"
                      aria-label="بازنشانی کد امنیتی"
                      // onClick={() =>
                      //   captchaRef.current && captchaRef.current.initializeCaptcha()
                      // }
                      onClick={() => setRecap(!reCap)}

                      className="px-3 h-[48px] py-2 rounded-md border border-gray-300 hover:bg-gray-50 active:scale-95 transition"
                    >
                      <Reload />
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-7 w-full h-[48px] bg-mainBlue text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "در حال پردازش..." : "ورود به سامانه"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};

export default UserTicketLogin;
