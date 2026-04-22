import React, { useRef, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Captcha } from "@nabidam/react-captcha";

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
      .test("captcha-match", "کد امنیتی نادرست است", (value) => {
        if (!captchaWord) return false;
        return normalizeDigits(value || "") === normalizeDigits(captchaWord);
      }),
  });

const SetadChangePassPage = () => {
  const captchaRef = useRef(null);
  const [captchaWord, setCaptchaWord] = useState("");

  const initialValues = {
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    captchaInput: "",
  };

  const onSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      // اینجا درخواست API تغییر رمز را می‌فرستی
      console.log("change password values:", values);

      // بعد از موفقیت:
      // resetForm();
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
              انتخاب کنید. رمز عبور جدید باید حداقل ۸ کاراکتر و ترکیبی از حروف
              و اعداد باشد.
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
                      type="password"
                      value={values.oldPassword}
                      onChange={(e) =>
                        setFieldValue("oldPassword", e.target.value)
                      }
                      error={touched.oldPassword && !!errors.oldPassword}
                      errorText={errors.oldPassword}
                    />
                  </div>
                  <div>
                    <MainInput2
                      label="رمز عبور جدید"
                      type="password"
                      holder="حداقل ۸ کاراکتر، شامل عدد و حرف"
                      value={values.newPassword}
                      onChange={(e) =>
                        setFieldValue("newPassword", e.target.value)
                      }
                      error={touched.newPassword && !!errors.newPassword}
                      errorText={errors.newPassword}
                    />
                  </div>
                  <div>
                    <MainInput2
                      label="تکرار رمز عبور جدید"
                      holder="حداقل ۸ کاراکتر، شامل عدد و حرف"
                      type="password"
                      value={values.confirmNewPassword}
                      onChange={(e) =>
                        setFieldValue("confirmNewPassword", e.target.value)
                      }
                      error={
                        touched.confirmNewPassword &&
                        !!errors.confirmNewPassword
                      }
                      errorText={errors.confirmNewPassword}
                    />
                  </div>
                </div>

                {/* کپچا */}
                <div className="mb-8">
                  <div className="flex flex-row items-center">
                    <div className="w-full flex flex-row xs:w-full xs:flex-col xs:items-start items-end justify-center gap-2">
                      <div className="flex-1 xs:w-full">
                        <MainInput2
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

                      <div className="flex xs:w-full xs:justify-center items-center gap-2">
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
                          className="px-2 h-[48px] py-2 rounded-md hover:bg-gray-50 active:scale-95 transition"
                        >
                          <Reload />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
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
