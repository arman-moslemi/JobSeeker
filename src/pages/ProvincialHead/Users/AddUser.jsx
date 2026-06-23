import React, { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { MainButton, MainInput2, UploadFile } from "../../../components";
import Eye from "../../../assets/icons/UserIcon/Eye";
import { axiosReq } from "../../../commons/axiosReq";
import { useNavigate, useLocation } from "react-router-dom";
import { OrbitProgress } from 'react-loading-indicators';
import Info from '../../../assets/icons/UserIcon/Info';


const AddUser = ({ token, mainRole }) => {
  const [signatureFileName, setSignatureFileName] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const [semats, setSemats] = useState([]);
  const [roles, setRoles] = useState([]);
  const [mainUser, setMainUser] = useState();
  const [isLoading, setIsLoading] = useState(true);
  const [isLoading2, setIsLoading2] = useState(true);
  const [provincesResData, setProvincesResData] = useState(null);

  const [initialValues, setInitialValues] = useState({
    roleId: 0,
    province: 0,
    sematId: 0,
    firstName: "",
    lastName: "",
    mobile: "",
    username: "",
    password: "",
    repeatPassword: "",
    gender: "male",
    userStatus: "active",
    sign: ""
  });
  // const ostanCode = location.state?.ostanCode || localStorage.getItem("ostanCode") || "1206000000";
  const { user, isSetad } = location.state || {};
  console.log('jhvjhv');
  console.log(user);
  const isEdit = !!user?.id;

  const getpositions = async () => {

    try {

      const res = await axiosReq("expert/GetRoles", "get");

      console.log("✅ GetRoles list (res.data.data):", res.data?.data);
      if ((res?.status === 200 || res?.status === 204)) {
        const list = res.data?.data || [];
        setRoles(
          list.map((r) => ({
            id: r.roleId,
            name: r.roleName,
          }))
        );
        setIsLoading(false)
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  }
  const getSemat = async () => {
    try {
      const res = await axiosReq("expert/GetSemat", "get");

      const sematList = res.data?.data || [];
      setSemats(
        sematList.map((r) => ({
          id: r.sematId,
          name: r.sematName
        }))
      );
      setIsLoading(false)
    }
    catch (err) {
      console.error("!Error fetching!", err)
    }
  }

  useEffect(() => {
    console.log(555)
    console.log(user)
    setInitialValues({
      roleId: user?.roleId,
      province: user?.province,
      sematId: user?.sematId === null ? 0 : user?.sematId,
      firstName: user?.name,
      lastName: user?.family,
      mobile: user?.mobile,
      username: user?.username,
      password: "",
      repeatPassword: "",
      gender: user?.gender
        ? (user?.gender === "1" ? "male" : "female")
        : "male",
      userStatus: user?.id
        ? (user?.isActive ? "active" : "inactive")
        : "active",
      sign: user?.sign || "",

    })
    setMainUser(user)

    getpositions();
    getSemat();

    if (mainRole === "admin" && isSetad === false) {
      getProvincesList();
    }

  }, []);

  const normalizeDigits = (val) => {
    if (!val) return "";
    return val
      .replace(/[۰-۹]/g, (d) => "0123456789"["۰۱۲۳۴۵۶۷۸۹".indexOf(d)])
      .replace(/[٠-٩]/g, (d) => "0123456789"["٠١٢٣٤٥٦٧٨٩".indexOf(d)]);
  };

  const normalizeMobile = (val) => {
    const en = normalizeDigits(val || "");
    return en.replace(/\D/g, "").slice(0, 11);
  };

  const validationSchema = Yup.object().shape({

    roleId: Yup.string().when([], {
      is: () => mainRole !== "admin",
      then: (schema) => schema.required("نقش الزامی است"),
      otherwise: (schema) => schema.notRequired(),
    }),

    sematId: Yup.string().when([], {
      is: () => mainRole !== "admin",
      then: (schema) => schema.required("سمت الزامی است"),
      otherwise: (schema) => schema.notRequired(),
    }),

    province: Yup.string().when([], {
      is: () => mainRole === "admin" && isSetad === false,
      then: (schema) => schema.required("استان الزامی است"),
      otherwise: (schema) => schema.notRequired(),
    }),
    firstName: Yup.string()
      .trim()
      .required("نام الزامی است")
      .matches(/^[آ-ی\s‌]+$/, "نام باید فارسی باشد"),
    lastName: Yup.string()
      .trim()
      .required("نام خانوادگی الزامی است")
      .matches(/^[آ-ی\s‌]+$/, "نام خانوادگی باید فارسی باشد"),
    username: Yup.string()
      .trim()
      .required("نام کاربری الزامی است")
      .matches(/^[a-zA-Z0-9_.]+$/, "نام کاربری باید انگلیسی باشد"),
    mobile: Yup.string()
      .transform((val) => normalizeMobile(val))
      .required("شماره موبایل الزامی است")
      .test("mobile-format", "شماره موبایل معتبر نیست", (val) => /^09\d{9}$/.test(val)),
    password: user?.id
      ? Yup.string()
      : Yup.string().required("رمز عبور الزامی است")
        .min(6, "رمز عبور باید حداقل ۶ کاراکتر باشد"),
    repeatPassword: user?.id
      ? Yup.string()
      : Yup.string().required("تکرار رمز عبور الزامی است")
        .oneOf([Yup.ref("password")], "تکرار رمز عبور با رمز عبور مطابقت ندارد"),
    gender: Yup.string().required(),
    userStatus: Yup.string().required(),
    sign: Yup.string().when(["roleId", "sematId"], {
      is: (roleId, sematId) => roleId == 1 && sematId == 1,
      then: (schema) => schema.required("بارگذاری امضای مدیرکل الزامی است"),
      otherwise: (schema) => schema.notRequired()
    })
  });

  const getProvincesList = async () => {
    if (provincesResData) return;
    try {
      const res = await axiosReq("baseInfo/GetAllOstans", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.code, name: item.name })
        });
        setProvincesResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };



  const handleSubmit = async (values, { setSubmitting, setStatus, setFieldError }) => {
    setStatus("");

    try {

      const isHarasat = [3, 4, 5].includes(Number(values?.roleId));
      const isHarasat2 = [3, 4, 5].includes(Number(user?.roleId));
      const isEdit = !!user?.id;

      const dto = {
        userId: user?.id,   // مهم برای ویرایش
        roleId: mainRole === "admin"
          ? (isSetad ? 2 : 3)
          : (values?.roleId || 0),
        ostanCode: values?.province || "",
        sematId: mainRole === "admin"
          ? (isSetad ? 0 : 1)
          : (isHarasat || isHarasat2 ? 0 : values?.sematId || 0),
        name: values?.firstName.trim(),
        family: values?.lastName.trim(),
        username: values?.username.trim(),
        password: values?.password,
        mobilePhone: normalizeMobile(values?.mobile),
        gender: values?.gender === "male" ? "1" : "2",
        isActive: values?.userStatus === "active",
        sign: values?.sign,
      };

      const url = isEdit
        ? "expert/UpdateHeiatOstan"
        : "expert/CreateHeiatOstan";

      // const method = isEdit ? "put" : "post";
      const method = "post";

      const res = await axiosReq(url, method, dto, "application/json");

      if (res === "BadRequest") {
        setStatus("درخواست نامعتبر است");
        return;
      }

      const responseData = res?.data || res;

      if (responseData?.isSuccess === false || responseData?.success === false) {
        setStatus(responseData?.error || responseData?.message || "خطا در ثبت کاربر");
        return;
      }

      if (res?.status === 200 || res?.status === 201) {
        setStatus(isEdit ? "کاربر با موفقیت ویرایش شد" : "کاربر با موفقیت ثبت شد");

        const targetPath = mainRole === "admin"
          ? (isSetad ? "/admin/setadUsers" : "/admin/provinceUsers")
          : "/provincial/usersList";

        setTimeout(() => {
          navigate(targetPath, {
            state: {
              refresh: true,
              message: "کاربر جدید با موفقیت ایجاد شد",
            }
          });
        }, 1500);
      }

    } catch (error) {
      if (error?.response?.status === 404) {
        setStatus("آدرس API یافت نشد");
      } else if (error?.data) {
        const data = error.data;
        if (data.errors) {
          Object.keys(data.errors).forEach((key) => {
            const fieldMap = {
              roleId: "roleId",
              province: "province",
              sematId: "sematId",
              name: "firstName",
              family: "lastName",
              Username: "username",
              Password: "password",
              MobilePhone: "mobile",
              Gender: "gender",
              IsActive: "userStatus",
            };
            const fieldName = fieldMap[key] || key;
            setFieldError(fieldName, data.errors[key][0]);
          });
        } else {
          setStatus(data.error || data.message || "خطای سرور");
        }
      } else {
        setStatus("خطای شبکه");
      }
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">


      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
        {isLoading ?
          <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
          :
          <Formik
            initialValues={initialValues}
            enableReinitialize
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, isSubmitting, setFieldValue, status }) => {
              const isHarasat = values?.role?.name === "عضو حراست";
              const isModirKol = values?.position?.name === "مدیر کل تعاون، کار و رفاه اجتماعی استان";

              return (
                <Form>
                  {mainRole === "admin" ? null :
                    <button
                      type="button"
                      onClick={() => navigate("/provincial/usersList")}
                      className="h-[44px] px-6 rounded-lg border mr-auto border-[#E5E5E5] text-[#555] font-IRANYekanBold hover:bg-gray-50 transition mb-6"
                    >
                      بازگشت به لیست کاربران
                    </button>
                  }

                  {status && (
                    <div className={`mb-6 p-4 rounded-lg text-[14px] font-IRANYekanBold ${status.includes("موفقیت")
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                      }`}>
                      {status}
                    </div>
                  )}

                  <div className="grid grid-cols-2 z940:grid-cols-1 gap-6">
                    {mainRole === "admin" ? null :
                      <MainInput2
                        label="نقش"
                        listBox
                        listItems={roles}
                        listBoxHolder="انتخاب کنید"
                        defaultVal={values?.roleId}
                        // value={values?.role}
                        value={roles.find(i => i.id === values?.roleId) || null}
                        onChange={(item) => {
                          setFieldValue("roleId", item.id);
                          console.log(item)
                          if ([3, 4, 5].includes(item?.id)) {
                            setFieldValue("sematId", 0);
                          }
                        }}
                        error={touched.roleId && errors.roleId}
                        errorText={errors.roleId}
                      />
                    }

                    {/* {!isHarasat || */}
                    {/* {mainRole === "admin" ? null : */}
                      <div>
                        {Number(values?.roleId)==3 ?
                          <MainInput2
                            label="سمت"
                            listBox
                            listItems={semats}
                            listBoxHolder="انتخاب کنید"
                            defaultVal={values?.sematId}
                            value={semats.find(i => i.id === values?.sematId) || null}
                            onChange={(item) => setFieldValue("sematId", item.id)}
                            error={touched.sematId && errors.sematId}
                            errorText={errors.sematId}
                          />
                          : null
                        }
                      </div>
                    {/* } */}

                    <MainInput2
                      label="نام"
                      value={values?.firstName}
                      defaultVal={user?.fullName}
                      holder="نام را اینجا بنویسید"
                      onChange={(e) => setFieldValue("firstName", e.target.value)}
                      error={touched.firstName && errors.firstName}
                      errorText={errors.firstName}
                    />

                    <MainInput2
                      label="نام خانوادگی"
                      value={values?.lastName}
                      holder="نام خانوادگی را اینجا بنویسید"
                      onChange={(e) => setFieldValue("lastName", e.target.value)}
                      error={touched.lastName && errors.lastName}
                      errorText={errors.lastName}
                    />

                    <MainInput2
                      label="نام کاربری"
                      value={values?.username}
                      holder="نام کاربری را اینجا بنویسید"
                      onChange={(e) => setFieldValue("username", e.target.value)}
                      error={touched.username && errors.username}
                      errorText={errors.username}
                    />

                    <MainInput2
                      label="شماره موبایل"
                      value={values?.mobile}
                      holder="شماره موبایل را اینجا بنویسید"
                      onChange={(e) => setFieldValue("mobile", normalizeMobile(e.target.value))}
                      error={touched.mobile && errors.mobile}
                      errorText={errors.mobile}
                    />
                    <div>
                      <MainInput2
                        label="رمز عبور"
                        password
                        leftIcon={<Eye />}
                        value={values?.password}
                        holder="رمزعبور را وارد کنید"
                        onChange={(e) => setFieldValue("password", e.target.value)}
                        error={touched.password && errors.password}
                        errorText={errors.password}
                      />
                      <div className="flex pt-[2px]">
                        <div className="pt-[3px] pl-[3px]"><Info red /></div>
                        <p className="font-IRANYekanMedium text-[12px] text-darkRed">حداقل ۸ کاراکتر و ترکیبی از حروف انگلیسی کوچک و بزرگ و اعداد و کاراکتر خاص باشد.</p>
                      </div>
                    </div>
                    <div>
                      <MainInput2
                        label="تکرار رمز عبور"
                        password
                        leftIcon={<Eye />}
                        value={values?.repeatPassword}
                        holder="رمز عبور را مجدداً وارد کنید"
                        onChange={(e) => setFieldValue("repeatPassword", e.target.value)}
                        error={touched.repeatPassword && errors.repeatPassword}
                        errorText={errors.repeatPassword}
                      />
                      <div className="flex pt-[2px]">
                        <div className="pt-[3px] pl-[3px]"><Info red /></div>
                        <p className="font-IRANYekanMedium text-[12px] text-darkRed">حداقل ۸ کاراکتر و ترکیبی از حروف انگلیسی کوچک و بزرگ و اعداد و کاراکتر خاص باشد.</p>
                      </div>
                    </div>
                    {mainRole === "admin" && isSetad === false ?
                      <MainInput2
                        onClick={getProvincesList}
                        label={'استان'}
                        listBox={true}
                        value={provincesResData?.find(c => c?.id == values.province) || null}
                        onChange={(val) => {
                          setFieldValue("province", val.id)
                        }}
                        // onBlur={() => setFieldTouched("province", true)}
                        error={touched.province && errors.province}
                        defaultVal={values?.province}
                        listItems={provincesResData}
                        listBoxHolder={'انتخاب کنید'}
                      />
                      : null
                    }

                    <div className="mt-4">
                      <p className="font-IRANYekanBold text-[15px] mb-4">جنسیت</p>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="gender"
                            className="w-5 h-5 text-[#F26419]"
                            checked={values?.gender === "male"}
                            onChange={() => setFieldValue("gender", "male")}
                          />
                          <span className="mr-2 text-[14px] font-IRANYekanMedium">مرد</span>
                        </label>
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="gender"
                            className="w-5 h-5 text-[#F26419]"
                            checked={values?.gender === "female"}
                            onChange={() => setFieldValue("gender", "female")}
                          />
                          <span className="mr-2 text-[14px] font-IRANYekanMedium">زن</span>
                        </label>
                      </div>
                      {touched.gender && errors.gender && (
                        <p className="text-red-500 text-sm mt-1">{errors.gender}</p>
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="font-IRANYekanBold text-[15px] mb-4">وضعیت کاربر</p>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="userStatus"
                            className="w-5 h-5 text-[#F26419]"
                            checked={values?.userStatus === "active"}
                            onChange={() => setFieldValue("userStatus", "active")}
                          />
                          <span className="mr-2 text-[14px] font-IRANYekanMedium">فعال</span>
                        </label>
                        <label className="flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="userStatus"
                            className="w-5 h-5 text-[#F26419]"
                            checked={values?.userStatus === "inactive"}
                            onChange={() => setFieldValue("userStatus", "inactive")}
                          />
                          <span className="mr-2 text-[14px] font-IRANYekanMedium">غیرفعال</span>
                        </label>
                      </div>
                      {touched.userStatus && errors.userStatus && (
                        <p className="text-red-500 text-sm mt-1">{errors.userStatus}</p>
                      )}
                    </div>
                  </div>

                  {values?.roleId == 1 && values?.sematId == 1 && (
                    <div className="w-full border-t border-[#E5E5E5] mt-8 pt-6">
                      <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-1">
                          <p className="font-IRANYekanBold text-[15px] mb-3">بارگذاری امضای مدیرکل</p>
                          <UploadFile
                            small
                            token={token}
                            setFile={(fileName) => setFieldValue("sign", fileName)}
                            accept=".jpg,.jpeg,.png,.pdf"
                          />
                          {errors?.sign ? <p className="text-[#f70d1a] text-[12px] mt-1 font-IRANYekanBold">{errors.sign}</p> : null}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="w-full flex justify-end mt-10 pt-6 border-t border-[#E5E5E5]">
                    <div className="w-[200px]">
                      <MainButton
                        label={isSubmitting ? "در حال ارسال..." : isEdit ? "ویرایش کاربر" : "ثبت کاربر"}
                        bgColor="bg-[#F26419] hover:bg-[#e55a15]"
                        type="submit"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                </Form>
              );
            }}
          </Formik>
        }
      </div>

    </div>
  );
};

export default AddUser;