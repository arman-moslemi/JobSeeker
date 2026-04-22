import React, { useRef, useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";
import Logo from "../../../assets/img/whiteLogo.png";
import { Reload } from "../../../assets/icons";
import { MainInput } from "../../index";
import axios from "axios";
import crypto from "crypto-js";
import { apiUrl } from "../../../commons/inFormTypes";
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Countdown from 'react-countdown';
import Cookies from "universal-cookie";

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
      .test("captcha-match", "کد امنیتی نادرست است", (value) => {
        if (!captchaWord) return false;
        return normalizeDigits(value || "") === normalizeDigits(captchaWord);
      }),
  });

const
  UserTicketLogin = () => {

    const [captcha, setCaptcha] = useState()
    const captchaRef = useRef();
    const navigate = useNavigate();
    const { state } = useLocation();

    // Validation Schema
    const validationSchema = Yup.object().shape({
      password: Yup.string()
        .required('رمزعبور الزامی است')
        .min(8, 'رمزعبور باید حداقل 8 کاراکتر باشد'),
      confirmPassword: Yup.string()
        .required('تکرار رمزعبور الزامی است')
        .oneOf([Yup.ref('password'), null], 'رمزعبور و تکرار آن باید یکسان باشند')
    });
    const [captchaWord, setCaptchaWord] = useState("");
    const [reCap, setRecap] = useState(false);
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

    // Initial Values
    const initialValues = {

      password: '',
      confirmPassword: '',
      captchaInput: ''

    };

    // Submit Handler
    const handleSubmit = async (values, { setSubmitting }) => {
      console.log('Form values:', values);
      console.log(state)
      // var hash = crypto.SHA512(state?.Cap).toString()
      const CapId = captchaWord.captchaId;
      const cookies = new Cookies();
      try {
        var updateOrg = await axios.post(apiUrl + "Auth/NewPassword", {
          NewPassword: values.password,
          Username: state?.Username?.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
          CaptchaInput: values.captchaInput,
          CaptchaId: CapId
        }, {
          headers: {
            Authorization: `Bearer ${cookies.get('token')}`,
            'X-Frame-Options': 'Deny',
            'X-Content-Type-Options': "nosniff",
            'X-XSS-Protection': "1; mode=block",
            "Referrer-Policy": "same-origin",
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"
          }
        });
        console.log(updateOrg)
        if (updateOrg?.status == 200 || updateOrg?.status == 204) {

          setSubmitting(false);
          // navigate("/user/startRequest");
          alert("رمز با موفقیت تغییر کرد.")
          navigate("/expertLogin")
        }
        else {
          alert(updateOrg.data)
        }
      }
      catch (error) {
        if (error?.response) {
          console.log(55)
          console.log(error?.response)

          alert(error?.response?.data)
          setRecap(!reCap)
        }
        else {
          setRecap(!reCap)

        }
      }


    };

    return (
      <>
        <div className="bg-white w-[40%] xl:w-[80%] lg:w-[95%] mx-auto mt-[40px] font-IRANYekanBold rounded-[15px] shadow-semiShadow p-10 lg:p-2 text-center">
          <div className="flex justify-end">
            <Link
              to={"/expertLogin"}
              className="text-[15px] text-[#1844a8] border-b border-dashed border-b-[#1844a8]"
            >
              ورود کارشناس
            </Link>
          </div>

          <img src={Logo} alt="لوگو" className="w-[150px] mx-auto mb-[20px]" />

          <span className="text-black text-center text-[25px] font-BTitr mt-[20px] block">
            تغییر رمزعبور</span>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, setFieldValue, values, errors, touched }) => (
              <Form className="w-[100%] bg-white shadow-mainBoxShadow h-auto md:h-[900px] py-[35px] px-[24px] mb-2 rounded-[15px]">
                {/* <div className='flex justify-center mb-[39px]'>
                                <p className='font-IRANYekanExtra text-[20px] text-mainBlue'>تغییر رمزعبور</p>
                            </div> */}
                <div>
                  <div>
                    <MainInput label="رمزعبور"
                      necessary={true}
                      // leftIcon={<PassIcon />}
                      value={values.password}
                      password={true}
                      onChange={(e) => setFieldValue('password', e.target.value)}
                      error={touched.password && errors.password}
                      errorText={errors.password}
                      min={8}
                      max={12} />
                  </div>
                  <div className='mt-[30px]'>
                    <MainInput label="تکرار رمزعبور"
                      necessary={true}
                      // leftIcon={<PassIcon />}
                      password={true}
                      value={values.confirmPassword}
                      onChange={(e) => setFieldValue('confirmPassword', e.target.value)}
                      error={touched.confirmPassword && errors.confirmPassword}
                      errorText={errors.confirmPassword}
                      min={8}
                      max={12} />
                  </div>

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
                  {/* <div className='mt-[30px] flex items-end'>
                            <MainInput label={<div className='flex items-center'><p className='font-IRANYekanBold text-mainBlue text-[16px] u390:text-[12px]'>کد امنیتی</p><p className='font-IRANYekanBold text-mainBlue text-[10px] mr-[6px]'>(بدون فاصله وارد کنید)</p></div>} />
                            <div className="flex mr-2 mb-2">
                                <Captcha className="flex " setWord={setCaptcha} ref={captchaRef} reloadText=""
                                    persianChars={true} fontFamily={"IRANSans"} backgroundColor={"#0a2867"} fontColor="#fff" border="1px solid #000" />
                                <button onClick={() => captchaRef.current.initializeCaptcha()} className="mr-2">
                                    <Reload />
                                </button>
                            </div>
                        </div> */}
                </div>
                <div className="mt-[31px]">
                  {/* <div>  
                                   <button
                                    type="submit"
                                    label={
                                        <div className="flex justify-center items-center">
                                            <p className="font-IRANYekanBold text-[16px] text-white ml-2">
                                                {isSubmitting ? 'در حال پردازش...' : 'تغییر رمز'}
                                            </p>
                                        </div>
                                    }
                                    disabled={isSubmitting}
                                /></div> */}


                  <button
                    type="submit"
                    className="mt-7 w-[100%] md:w-[100%] h-[48px] bg-mainBlue text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"

                  > ارسال</button>
                </div>

              </Form>
            )}
          </Formik>
        </div>
      </>
    );
  };

export default UserTicketLogin;
