import React, { useRef, useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";
import { axiosReq } from "../../commons/axiosReq";
import Eye from "../../assets/icons/UserIcon/Eye";
import { MainInput2 } from "../../components";
import { Reload } from "../../assets/icons";

// تبدیل ارقام فارسی / عربی به انگلیسی
const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

// اسکیما‌ی اعتبارسنجی، وابسته به کلمه‌ی کپچا
const buildValidationSchema = (captchaWord) =>
  Yup.object().shape({
    oldPassword: Yup.string()
      .required("رمز عبور قبلی الزامی است"),
    newPassword: Yup.string()
      .required("رمز عبور جدید الزامی است")
      .min(8, "رمز عبور جدید باید حداقل ۸ کاراکتر باشد")
      .matches(
        /^(?=.*[A-Za-zآ-ی])(?=.*\d).+$/,
        "رمز عبور جدید باید ترکیبی از حروف و اعداد باشد"
      )
      .test(
        "different-from-old",
        "رمز عبور جدید نباید با رمز قبلی یکسان باشد",
        function (value) {
          const { oldPassword } = this.parent;
          if (!value || !oldPassword) return true;
          return value !== oldPassword;
        }
      ),
    confirmNewPassword: Yup.string()
      .required("تکرار رمز عبور جدید الزامی است")
      .oneOf(
        [Yup.ref("newPassword")],
        "رمز عبور جدید و تکرار آن یکسان نیستند"
      ),
    captchaInput: Yup.string()
      .transform((v) => normalizeDigits((v || "").replace(/\s+/g, "")))
      .required("کد امنیتی الزامی است")
    ,
  });

const SetadChangePassPage = () => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");
  const [captchaData, setCaptchaData] = useState(null);
  const [reCap, setRecap] = useState(false);

  const initialValues = {
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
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

  const onSubmit = async (values, { setSubmitting, resetForm, setFieldError }) => {
    try {
      const capId = captchaData?.id;
      if (!capId) {
        setFieldError("captchaInput", "کپچا هنوز دریافت نشده. دوباره تلاش کنید.");
        return;
      }

      const payload = {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
        Captcha: values.captchaInput,
        CaptchaId: capId,
        // captcha: ,
        // captchaId: ,
      };

      const res = await axiosReq("auth/ChangePassword", "post", payload);

      if (res?.status === 200 || res?.status === 201) {
        alert("رمز عبور با موفقیت تغییر کرد");
        resetForm();

        // رفرش کپچا
        setCaptchaWord("");
        captchaRef.current?.initializeCaptcha();
      } else {
        alert("خطا در تغییر رمز عبور");
      }
    } catch (err) {
      // اگر بک پیام خطا برمی‌گرداند:
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "خطا در تغییر رمز عبور";

      // اگر خواستی خطا زیر فیلد خاص نمایش داده شود:
      // setFieldError("oldPassword", msg);

      alert(msg);

      // بهتره کپچا هم بعد از خطا عوض شود
      setCaptchaWord("");
      captchaRef.current?.initializeCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        <div className="max-w-[640px] mx-auto">
          {/* عنوان و توضیحات */}
          <div className="mb-8 text-center">
            <p className="text-[20px] font-IRANYekanExtra mb-2">
              تغییر رمز عبور
            </p>
            <p className="text-[13px] font-IRANYekanMedium text-gray-600">
              لطفاً رمز عبور قبلی خود را وارد کرده و یک رمز عبور جدید قوی
              انتخاب کنید. رمز عبور جدید باید حداقل ۸ کاراکتر و ترکیبی از حروف انگلیسی کوچک و بزرگ و اعداد و کارکتر خاص باشد.
            </p>
          </div>

          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={buildValidationSchema(captchaWord)}
            onSubmit={onSubmit}
          >
            {({ values, errors, touched, isSubmitting, setFieldValue }) => (
              <Form>
                {/* سه اینپوت رمز */}
                <div className="grid grid-cols-1  gap-4 mb-6">
                  <div className="md:col-span-1">
                    <MainInput2
                      label="رمز عبور قبلی"
                      holder="رمزعبور قبلی را وارد کنید"
                      password
                      leftIcon={<Eye />}
                      value={values.oldPassword}
                      onChange={(e) =>
                        setFieldValue("oldPassword", e.target.value)
                      }
                      error={touched.oldPassword && errors.oldPassword}

                    />
                  </div>
                  <div>
                    <MainInput2
                      label="رمز عبور جدید"
                      password
                      leftIcon={<Eye />}
                      holder="حداقل ۸ کاراکتر، شامل عدد و حرف"
                      value={values.newPassword}
                      onChange={(e) =>
                        setFieldValue("newPassword", e.target.value)
                      }
                      error={touched.newPassword && errors.newPassword}
                    />
                  </div>
                  <div>
                    <MainInput2
                      label="تکرار رمز عبور جدید"
                      holder="حداقل ۸ کاراکتر، شامل عدد و حرف"
                      password
                      leftIcon={<Eye />}
                      value={values.confirmNewPassword}
                      onChange={(e) =>
                        setFieldValue("confirmNewPassword", e.target.value)
                      }
                      error={
                        touched.confirmNewPassword &&
                        errors.confirmNewPassword
                      }
                    />
                  </div>
                </div>

                {/* کپچا */}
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
                        error={touched.captchaInput && errors.captchaInput}
                      />
                    </div>

                    <div
                      className={`flex p365:w-full items-center gap-2 captcha ${touched.captchaInput && errors.captchaInput
                        ? "pt-[0px]"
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

                <div className="flex justify-center mt-9">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full md:w-[260px] h-[48px] bg-mainBlue shadow-mainBlueButtonShadow text-white rounded-lg text-[16px] font-IRANYekanExtra transition-all duration-300 hover:opacity-90 active:scale-[0.99]"
                  >
                    {isSubmitting ? "در حال پردازش..." : "ثبت و تغییر رمز عبور"}
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default SetadChangePassPage;
