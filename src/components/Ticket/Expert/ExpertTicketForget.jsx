import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";
import Logo from "../../../assets/img/whiteLogo.png";
import { Reload } from "../../../assets/icons";
import { MainInput } from "../..";
import axios from "axios";
import { apiUrl } from "../../../commons/inFormTypes";
import Cookies from "universal-cookie";
import crypto from "crypto-js";

// helpers
const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

const buildValidation = (captchaWord) =>
  Yup.object().shape({
    username: Yup.string()
      .trim()
      .required("نام کاربری الزامی است")
      .min(3, "نام کاربری باید حداقل ۳ کاراکتر باشد"),
    password: Yup.string()
      .required("رمز عبور الزامی است")
      .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
    captchaInput: Yup.string()
      .transform((v) => (v || "").replace(/\s+/g, ""))
      .required("کد امنیتی الزامی است")
    // .test("captcha", "کد امنیتی نادرست است", (value) => {
    //   if (!captchaWord) return false;
    //   return normalizeDigits(value || "") === normalizeDigits(captchaWord);
    // }),
  });

const ExpertTicketForget = () => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");
  const [reCap, setRecap] = useState(false);
  const navigate = useNavigate();

  const initialValues = {
    username: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting, setFieldError, resetForm }) => {
    try {
      console.log(values)
      const Username = values.username;
      const CapId = captchaWord.captchaId;
      console.log(11)

      const Cap = values.captchaInput; // the generated word
      console.log(33)
      console.log(Cap)
      // const hash = crypto.SHA512(Cap).toString(); 
      console.log(22)

      const res = await axios.post(
        apiUrl + "Auth/ForgetPassword",
        { Username, CaptchaInput: Cap, CaptchaId: CapId },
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
        navigate("/verifyExpert", {
          state: {
            Username,
          },
        });


        // navigate("/verifyExpert")
      } else {
        setSubmitting(false);
        // surface server message if available
        setFieldError("captchaInput", res?.data || "خطایی رخ داده است");
        // refresh captcha on error
        // if (captchaRef.current) 
        //   captchaRef.current.initializeCaptcha();
        setRecap(!reCap)
      }
    } catch (error) {
      if (error?.response) {
        console.log(55)
        console.log(error?.response)

        alert(error?.response?.data)
        setRecap(!reCap)
      }
      // if (captchaRef.current) captchaRef.current.initializeCaptcha();
      // resetForm({ values: { ...values, captchaInput: "" } });
    } finally {
      setSubmitting(false);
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
    <div className="bg-white w-[40%] xl:w-[80%] lg:w-[95%] mx-auto mt-[40px] font-IRANYekanBold rounded-[15px] shadow-semiShadow p-10 lg:p-2 text-center">


      <img src={Logo} alt="لوگو" className="w-[150px] mx-auto mb-[20px]" />
      <span className="text-black text-center text-[25px] font-BTitr mt-[20px] block">
        فراموشی رمز کارشناس  مجوز کاریابی
      </span>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        // validationSchema={buildValidation(captchaWord)}
        onSubmit={onSubmit}
      >
        {({ values, errors, touched, isSubmitting, setFieldValue }) => (
          <Form>
            {/* username */}

            <div className="mt-8">
              <MainInput
                label={"نام کاربری"}
                holder={"مثلاً admin"}
                max={15} min={3}
                value={values.username}
                onChange={(e) => setFieldValue("username", e.target.value)}
                error={touched.username && !!errors.username}
                errorText={errors.username}
              />

            </div>



            {/* captcha */}
            <div className="mt-6 flex p365:flex-col-reverse items-end justify-center gap-3">
              <div className="flex-1 p365:w-full">
                <MainInput
                  label={
                    <div className="flex items-center">
                      <p className="font-IRANYekanBold text-mainBlue text-[16px]">کد امنیتی</p>
                      <p className="font-IRANYekanBold text-mainBlue text-[10px] mr-[6px]">
                        (بدون فاصله وارد کنید)
                      </p>
                    </div>
                  }
                  holder={"مثلاً ..."}
                  value={values.captchaInput}
                  onKeyPress={(e) => {
                    if (e.key === " ") e.preventDefault(); // no spaces
                  }}
                  onChange={(e) => setFieldValue("captchaInput", e.target.value)}
                  error={touched.captchaInput && !!errors.captchaInput}
                  errorText={errors.captchaInput}
                />
              </div>

              <div className={`flex p365:w-full items-center gap-2 captcha ${touched.captchaInput && !!errors.captchaInput ? "pb-[22px]" : ""}`}>

                <img
                  src={`data:image/png;base64,${captchaWord?.imageData}`}
                  alt="Base64"
                // style={{ width: "200px", height: "auto" }}
                />
                <button
                  type="button"
                  aria-label="بازنشانی کد امنیتی"
                  // onClick={() => captchaRef.current && captchaRef.current.initializeCaptcha()}
                  onClick={() => setRecap(!reCap)}
                  className="px-3 h-[48px] py-2 rounded-md border border-gray-300 hover:bg-gray-50 active:scale-95 transition"
                >
                  <Reload />
                </button>
              </div>

            </div>

            {/* submit */}
            <button
              type="submit"
              className="mt-7 w-[100%] h-[48px] bg-mainBlue text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
              disabled={isSubmitting}
            >
              {isSubmitting ? "در حال پردازش..." : "تایید"}
            </button>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default ExpertTicketForget;
