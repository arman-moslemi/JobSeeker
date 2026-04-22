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
  VerifyExpert = () => {
    const captchaRef = useRef(null);
    const [captchaWord, setCaptchaWord] = useState("");
    const [capInput, setCapInput] = useState("");
    const [reCap, setRecap] = useState(false);
    const navigate = useNavigate();
    const { state } = useLocation();
    const [code, setCode] = useState("");
    const [erPass, setErPass] = useState(false)
    const [k, setK] = useState(false);
    const [onsms, setOnSms] = useState(false);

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
    const smsreload = () => {
      setK((i) => !i);
      const CapId = captchaWord.captchaId;

      axios
        .post(apiUrl + "Auth/ForgetPassword", {
          // Mobile: state?.Mobile.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
          Username: state?.Username.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
          // Cap: state?.Cap
          CaptchaInput: capInput,
          CaptchaId: CapId
        }, {
          headers: {
            // Authorization: `Bearer ${hash}`,
            'X-Frame-Options': 'Deny',
            'X-Content-Type-Options': "nosniff",
            'X-XSS-Protection': "1; mode=block",
            "Referrer-Policy": "same-origin",
            "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"
          }
        })
        .then(function (response2) {
          console.log("sms")
          console.log(response2)
          console.log(response2.data)
          setOnSms(true)
          if (response2.request.status == 200) {
            alert("با موفقیت ارسال شد")


          }
          else {
            alert("شماره موبایل نادرست می باشد")


            // navigate("/Verify",{state: {id:"1234" ,Mobile:mobile,NationalCode:nationalCodeManager, Password:pass, BirthayManager:birthday}});

          }
        })
        .catch(function (error) {
          console.log(error);
          setRecap(!reCap)

        });
    }
    const verifyCode = () => {
      console.log(555)
      console.log(state)

      if (code == "") {
        setErPass(true)
      }
      else {
        console.log(999)
        console.log(state)
        console.log(state?.allValues)
        const CapId = captchaWord.captchaId;
        try {


          axios
            .post(apiUrl + "Auth/VerifyForget", {
              Username: state?.Username?.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
              Code: code?.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)),
              CaptchaInput: capInput,
              CaptchaId: CapId

            }, {
              headers: {
                'X-Frame-Options': 'Deny',
                'X-Content-Type-Options': "nosniff",
                'X-XSS-Protection': "1; mode=block",
                "Referrer-Policy": "same-origin",
                "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload"
              }
            })
            .then(function (response2) {
              console.log("verify")
              console.log(response2)
              console.log(response2?.data)

              if (response2.status == 200) {
                // alert("ثبت نام با موفقیت انجام شد")
                const cookies = new Cookies();
                cookies.set('token', response2.data, { path: '/' })
                // cookies.set('Role', response2.data?.role, { path: '/' })

                navigate("/changePassword", { state: { Username: state?.Username } })
              }
              else {
                console.log(response2?.data)
                alert(response2?.data)
                setRecap(!reCap)
              }
            })
        } catch (error) {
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
      }


    };
    const Addsms = () =>
      <div className="flex items-center justify-center">
        <p className="font-thin text-sm ml-2">
          دریافت مجدد کد از طریق
        </p>
        <button onClick={() => smsreload()} className="text-mainColor border-b border-dashed">
          پیامک
        </button>
      </div>;


    const maxLengthCheck = (object) => {
      if (object.target.value.length > object.target.maxLength) {
        object.target.value = object.target.value.slice(0, object.target.maxLength)
      }
    }

    const renderer = ({ hours, minutes, seconds, completed }) => {

      // Render a countdown
      if (completed) {
        return <Addsms />
      }
      else
        return <>
          <div style={{ display: 'flex', alignItems: 'center', alignContent: 'center', justifyContent: 'center' }}>
            <span >
              {minutes}:{seconds}
            </span>
            <p className="mr-2 font-thin text-sm">


              مانده تا دریافت مجدد کد
            </p>
          </div>

        </>;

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
            ثبت کد تایید        </span>
          <div className="w-[100%] bg-white shadow-mainBoxShadow h-[350px] py-[35px] px-[24px] mb-2 rounded-[15px]">
            {/* <div className='flex justify-center mb-[39px]'>
            <p className='font-IRANYekanExtra text-[20px] text-mainBlue'>ثبت کد تایید</p>
          </div> */}
            <div className='flex flex-col items-center'>
              <p className='font-IRANYekanBold text-[16px] text-mainBlue mb-[18px]'>کد تایید ارسال شده را با دقت وارد کنید</p>
              <div class="w-full my-6 px-2">

                <MainInput onChange={(e) => { setErPass(false); setCode(e.target.value) }}
                  maxLength={6}
                  onInput={maxLengthCheck}
                  // leftIcon={<Left />}
                  type="number"
                  id="input-group-1" holder="کد تایید" />
                {
                  erPass ?
                    <span class="flex items-center font-medium tracking-wide text-[#ff0000] text-xs mt-1 ml-1">
                      لطفا فیلد را وارد نمایید !
                    </span>
                    :
                    null
                }
              </div>
              <div className=' flex items-end'>
                <div className='w-full'>
                  <MainInput onChange={(e) => setCapInput(e.target.value)} max={4} onKeyPress={(event) => {
                    if (/[0-9]/.test(event.key)) {
                      event.preventDefault();
                    }
                    if (/[a-z]/.test(event.key)) {
                      event.preventDefault();
                    }
                    if (/[A-Z]/.test(event.key)) {
                      event.preventDefault();
                    }

                  }} ></MainInput>
                </div>
                <div className={`flex mr-1  h-[48px] w-[230px] items-end  : "mb-2"}`}>

                  <img
                    src={`data:image/png;base64,${captchaWord?.imageData}`}
                    alt="Base64"
                  // style={{ width: "200px", height: "auto" }}
                  />
                  <button
                    type="button"
                    onClick={() => setRecap(!reCap)}
                    className="mr-2"
                  >
                    <Reload />
                  </button>
                </div>
              </div>
              {/* <p className='font-IRANYekanBold text-[16px] text-buttonBlue mt-[25px]'>00 : 45</p> */}
              <Countdown
                key={k}
                date={Date.now() + 90000}
                renderer={renderer}
                //  onComplete={onCompleteTimeFun}
                className='font-IRANYekanBold text-[16px] text-buttonBlue mt-[25px]'
              />
            </div>
            <div className="mt-[15px] lg:mt-2 w-[100%] flex justify-center">
              <div className="w-[100%]">

                <button
                  onClick={() => verifyCode()}
                  className="mt-7 w-[100%] md:w-[100%] h-[48px] bg-mainBlue text-white rounded-lg text-lg font-IRANYekanBold transition-all duration-300 hover:opacity-90 active:scale-[0.99]"

                > ارسال</button>
              </div>
            </div>

          </div>
        </div>
      </>
    );
  };

export default VerifyExpert;
