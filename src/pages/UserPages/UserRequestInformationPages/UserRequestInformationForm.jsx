import React, { useEffect, useState } from "react";
import { MainInput2 } from "../../../components";
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";

const UserRequestInformationForm = () => {
  const navigate = useNavigate();
  const [userVaziatCoo, setUserVaziatCoo] = useState("");

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };
  const savedView = getCookie("requestView");

  const mainListSchema = Yup.object({
    q01: Yup.string().required("این فیلد الزامی است"),
    q02: Yup.string().required("این فیلد الزامی است"),
    q03: Yup.string().required("این فیلد الزامی است"),
    q04: Yup.string().required("این فیلد الزامی است"),
    q05: Yup.string().required("این فیلد الزامی است"),
    q06: Yup.string().required("این فیلد الزامی است"),
    q07: Yup.string().required("این فیلد الزامی است"),
    q08: Yup.string().required("این فیلد الزامی است"),
    q09: Yup.string().required("This field is required"),
    q10: Yup.string().required("This field is required"),
    q11: Yup.string().required("This field is required"),
  });

  const mainListFormik = useFormik({
    initialValues: {
      q01: "",
      q02: "",
      q03: "",
      q04: "",
      q05: "",
      q06: "",
      q07: "",
      q08: "",
      q09: "",
      q10: "",
      q11: "",
    },
    validationSchema: mainListSchema,
    enableReinitialize: true,
    onSubmit: async (values) => {
      try {
        const payload = {
          k01: values.q01,
          k02: values.q02,
          k03: values.q03,
          k04: values.q04,
          k05: values.q05,
          k06: values.q06,
          k07: values.q07,
          k08: values.q08,
          k09: values.q09,
          k10: values.q10,
          k11: values.q11,
        };

        console.log("SEND =>", payload);
        const res = await axiosReq(
          `request/des/${savedView}`,
          // "put",
          "post",
          payload
        );

        if ((res?.status === 200 || res?.status === 204)) {
          navigate("/user/requestInformation/uploadDocuments");
        } else {
          console.warn("Unexpected API structure:", res);
        }
      } catch (err) {
        console.error("❌ Error fetching alerts:", err);
      }
    },
  });

  useEffect(() => {
    const cookies = new Cookies();
    setUserVaziatCoo(cookies.get("userVaziatCo"));
  }, []);

  const isDisable = ![null, "D000", "K000", "D91", "K91"].includes(userVaziatCoo);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const url = `request/des/${savedView}`;
        const res = await axiosReq(url, "get");

        if (res?.status === 200 || res?.status === 204) {
          const d = res.data.data;

          // مقادیر را از پاسخ API استخراج کن
          mainListFormik.setFieldValue("q01", d?.k01 || "");
          mainListFormik.setFieldValue("q02", d?.k02 || "");
          mainListFormik.setFieldValue("q03", d?.k03 || "");
          mainListFormik.setFieldValue("q04", d?.k04 || "");
          mainListFormik.setFieldValue("q05", d?.k05 || "");
          mainListFormik.setFieldValue("q06", d?.k06 || "");
          mainListFormik.setFieldValue("q07", d?.k07 || "");
          mainListFormik.setFieldValue("q08", d?.k08 || "");
          mainListFormik.setFieldValue("q09", d?.k09 || "");
          mainListFormik.setFieldValue("q10", d?.k10 || "");
          mainListFormik.setFieldValue("q11", d?.k11 || "");
        }
      } catch (error) {
        console.error("❌ error fetching job data:", error);
      }
    };

    fetchInitialData();
  }, [savedView]);


  return (
    <div className="w-full pb-14">
      <div className="py-[40px] px-[100px] z940:px-[25px] flex flex-col gap-6">
        {/* 1 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            1. هدف شما از تاسیس دفتر مشاوره شغلی و کاریابی غیردولتی خارجی چیست؟
            به طور خلاصه بیان کنید.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q01}
            onChange={e => mainListFormik.setFieldValue("q01", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q01", true)}
            error={mainListFormik.touched.q01 && mainListFormik.errors.q01}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 2 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            2. کشور هدف شما برای اعزام نیروی کار کدام است؟ دلایل انتخاب خود را
            بیان نمایید.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q02}
            onChange={e => mainListFormik.setFieldValue("q02", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q02", true)}
            error={mainListFormik.touched.q02 && mainListFormik.errors.q02}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 3 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            3. در زمینه قوانین کار، مهاجرت و ویزای کار کشور هدف توضیحات مختصری
            ارائه نمایید.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q03}
            onChange={e => mainListFormik.setFieldValue("q03", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q03", true)}
            error={mainListFormik.touched.q03 && mainListFormik.errors.q03}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 4 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            4. قرارداد بین‌المللی با کارفرمای خارجی چگونه منعقد می‌گردد؟
            دربرگیرنده چه مواردی می‌باشد؟ *
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q04}
            onChange={e => mainListFormik.setFieldValue("q04", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q04", true)}
            error={mainListFormik.touched.q04 && mainListFormik.errors.q04}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 5 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            5. برنامه عملیاتی شما در زمینه شناسایی و کسب فرصت‌های شغلی،
            بکارگماری و اعزام نیروی کار به کشور هدف چیست؟ *
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q05}
            onChange={e => mainListFormik.setFieldValue("q05", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q05", true)}
            error={mainListFormik.touched.q05 && mainListFormik.errors.q05}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 6 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            6. به نظر شما چه تفاوتی بین مهاجرت، اعزام نیروی کار و خروج نخبگان و
            دانش‌آموختگان وجود دارد؟ توضیح دهید.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q06}
            onChange={e => mainListFormik.setFieldValue("q06", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q06", true)}
            error={mainListFormik.touched.q06 && mainListFormik.errors.q06}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 7 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            7. راهکارهای شما برای حل چالش‌های اعزام نیروی کار به خارج از کشور
            چیست؟ *
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q07}
            onChange={e => mainListFormik.setFieldValue("q07", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q07", true)}
            error={mainListFormik.touched.q07 && mainListFormik.errors.q07}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 8 */}
        <div>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            8. پیش‌بینی شما برای به‌کارگیری نیروی کار ایرانی در کشور هدف،
            سالانه چند نفر است و در چه رسته‌های شغلی می‌باشد؟ *
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q08}
            onChange={e => mainListFormik.setFieldValue("q08", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q08", true)}
            error={mainListFormik.touched.q08 && mainListFormik.errors.q08}
            holder={"لورم ایپسوم ...."}
          />
        </div>

        {/* 9 - English */}
        <div style={{ direction: "ltr" }}>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            9. summarize your motivation, work plans and goals for establishing
            recruitment agencies.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q09}
            onChange={e => mainListFormik.setFieldValue("q09", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q09", true)}
            error={mainListFormik.touched.q09 && mainListFormik.errors.q09}
            holder={"lorem ipsum ...."}
          />
        </div>

        {/* 10 - English */}
        <div style={{ direction: "ltr" }}>
          <p className="text-[15px] font-IRANYekanBold mb-2">
            10. explain the rules and regulations of migration of your
            destination country you are familiar with.*
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q10}
            onChange={e => mainListFormik.setFieldValue("q10", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q10", true)}
            error={mainListFormik.touched.q10 && mainListFormik.errors.q10}
            holder={"lorem ipsum ...."}
          />
        </div>

        {/* 11 - English */}
        <div style={{ direction: "ltr" }}>
          <p className="text-[15px] font-IRANYekanBold mb-2 text-left ">
            11.what is difference between migration and sending labour force
            abroad? *
          </p>
          <MainInput2
            longText={true && !isDisable}
            longTextDisable={isDisable}
            value={mainListFormik.values.q11}
            onChange={e => mainListFormik.setFieldValue("q11", e.target.value)}
            onBlur={() => mainListFormik.setFieldTouched("q11", true)}
            error={mainListFormik.touched.q11 && mainListFormik.errors.q11}
            holder={"lorem ipsum...."}
          />
        </div>
      </div>
      <div className='w-full mt-[8px] pl-14 flex justify-end items-center'>
        <button onClick={() => navigate("/user/requestInformation/employment")} className='h-[48px] px-[26px] xs:ml-0 xs:mt-2 rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
          <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
        </button>
        {isDisable ?
          <button onClick={() => navigate("/user/requestInformation/uploadDocuments")} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
            <p className='text-[18px] text-white font-IRANYekanExtra'>گام بعدی</p>
          </button>
          :
          <button onClick={mainListFormik.handleSubmit} className='h-[48px] q339:h-[60px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
            <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و رفتن به گام بعدی</p>
          </button>
        }
      </div>
    </div>

  );
};

export default UserRequestInformationForm;
