// src/components/Login/ExpertForgotStep2.jsx
import React from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import MainInput2 from "../Main/MainInput";

const normalizeDigits = (val = "") =>
  val
    .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
    .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);

const validationSchema = Yup.object().shape({
  code: Yup.string()
    .transform((v) => normalizeDigits(v || "").trim())
    .required("کد تایید الزامی است")
    .min(4, "کد تایید خیلی کوتاه است")
    .max(10, "کد تایید خیلی بلند است"),
});

const SetadForgetStep2 = ({ username, onSuccess }) => {
  const initialValues = { code: "" };

  const onSubmit = async (values, { setSubmitting }) => {
    try {
      console.log("Forgot step 2:", { username, ...values });
      // اینجا کد تایید را به بک‌اند می‌فرستی
      onSuccess && onSuccess();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ values, errors, touched, isSubmitting, setFieldValue }) => (
        <Form>
          <div className="rounded-2xl bg-white shadow-mainBlueButtonShadow h-fit">
            <div className="yellow-header-wrapper">
              <div className="yellow-header">
                <span className="text-[18px] text-white font-IRANYekanExtra">
                  بازیابی رمز عبور - مرحله ۲
                </span>
              </div>
            </div>

            <div className="mb-[40px] mt-[70px] mx-[25px] flex flex-col gap-3">
              <p className="text-[14px] font-IRANYekanMedium mb-2">
                کد تایید ارسال شده به شماره موبایل کاربر{" "}
                <span className="font-IRANYekanBold">{username}</span> را وارد
                کنید.
              </p>

              <MainInput2
                label="کد تایید"
                holder="مثلاً ۱۲۳۴۵"
                value={values.code}
                onKeyPress={(e) => {
                  if (!/[0-9۰-۹]/.test(e.key)) e.preventDefault();
                }}
                onChange={(e) =>
                  setFieldValue("code", normalizeDigits(e.target.value))
                }
                error={touched.code && !!errors.code}
                errorText={errors.code}
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full h-[48px] mb-[20px] bg-mainBlue shadow-mainBlueButtonShadow text-white rounded-lg text-lg font-IRANYekanBold"
              >
                {isSubmitting ? "در حال بررسی..." : "تایید کد و ادامه"}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default SetadForgetStep2;
