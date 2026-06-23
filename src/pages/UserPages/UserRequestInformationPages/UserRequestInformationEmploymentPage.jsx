import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { MainInput2 } from "../../../components";
import Pen from "../../../assets/icons/UserIcon/Pen";
import { axiosReq } from "../../../commons/axiosReq";
import Info from '../../../assets/icons/UserIcon/Info';
import * as Yup from "yup";
import { Formik, useFormik, validateYupSchema } from "formik";
import Cookies from "universal-cookie";

const provinceOptions = [
  { id: 1, name: "تهران" },
  { id: 2, name: "فارس" },
  { id: 3, name: "مازندران" },
  { id: 4, name: "خراسان رضوی" },
];

const countyOptionsByProvince = {
  تهران: [
    { id: 1, name: "تهران" },
    { id: 2, name: "ری" },
    { id: 3, name: "اسلامشهر" },
    { id: 4, name: "شهریار" },
  ],
  فارس: [
    { id: 1, name: "شیراز" },
    { id: 2, name: "مرودشت" },
  ],
  مازندران: [
    { id: 1, name: "ساری" },
    { id: 2, name: "بابل" },
  ],
  "خراسان رضوی": [
    { id: 1, name: "مشهد" },
    { id: 2, name: "نیشابور" },
  ],
};

const tehranAgencyNames = [
  "کاریابی دماوند نوین",
  "تدریس زبان انگلیسی",
  "کاریابی توسعه دماوند",
  "کاریابی تهران نوین",
  "کاریابی ری",
];

const jobTypeOptions = [
  { id: 1, name: "عمومی" },
  { id: 2, name: "تخصصی IT" },
  { id: 3, name: "تخصصی مهندسی" },
  { id: 4, name: "تخصصی پزشکی" },
  { id: 99, name: "سایر" },
];

const UserRequestInformationEmploymentPage = () => {
  const navigate = useNavigate();

  const [postalCodeInquiry, setPostalCodeInquiry] = useState(false);
  const [normalAdressInput, setNormalAdressInput] = useState(false);
  const [agencySuggestions, setAgencySuggestions] = useState([]);
  const [agencySearchLoading, setAgencySearchLoading] = useState(false);
  const [agencyName, setAgencyName] = useState("");
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [similarNames, setSimilarNames] = useState([]);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [provincesResData, setProvincesResData] = useState(null);
  const [cityResData, setCityResData] = useState(null);
  const [countryResData, setCountryResData] = useState(null);
  const [resData, setResData] = useState(null);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  const [proEmploymentTypeResData, setProEmploymentTypeResData] = useState(null);
  const searchTimeout = useRef(null);
  const [userKaryabiType, setUserKaryabiType] = useState("");

  const [selectedJobType, setSelectedJobType] = useState(null);
  const [customJobTypeTitle, setCustomJobTypeTitle] = useState("");
  const [userVaziatCoo, setUserVaziatCoo] = useState("");

  const mainListFormikRef = React.useRef(null);

  useEffect(() => {
    const cookies = new Cookies();
    setUserKaryabiType(cookies.get("userKaryabiType"));
  }, []);

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
  };
  const savedView = getCookie("requestView");

  const mainListSchema = Yup.object({
    province: Yup.number().required("این فیلد الزامی است"),
    city: Yup.number().required("این فیلد الزامی است"),
    country: Yup.array().required("این فیلد الزامی است"),

    // ۱. منطق جدید برای نام انگلیسی
    employmentEngName: Yup.string()
      .matches(/^[A-Za-z0-9\s]+$/, "فقط حروف و اعداد انگلیسی مجاز است")
      .when([], {
        is: () => userKaryabiType === 2,
        then: (schema) => schema.required("این فیلد الزامی است"),
        otherwise: (schema) => schema.notRequired(),
      }),

    employmentName: Yup.string()
      .required("این فیلد الزامی است")
      .test("agency-exists", "نام مشابه موجود است", function () {
        if (agencySuggestions && agencySuggestions.length > 0) {
          return false;
        }
        return true;
      }),

    // ۲. منطق جدید برای نوع فعالیت (اگر ۲ بود اجباری نباشد)
    activityType: Yup.number().when([], {
      is: () => userKaryabiType === 2,
      then: (schema) => schema.notRequired(),
      otherwise: (schema) => schema.required("این فیلد الزامی است"),
    }),

    specializedEmploymentType: Yup.number().required("این فیلد الزامی است"),

    // ۳. منطق جدید برای توضیحات نوع فعالیت
    karyabiActionTypeNameDesc: Yup.string().when(["activityType"], {
      is: (activityTypeValue) => {
        // اگر نوع ۲ بود کلاً اجباری نباشد
        if (userKaryabiType === 2) return false;

        // در غیر این صورت طبق منطق قبلی "سایر" چک شود
        const item = employmentTypeResData?.find((i) => i.id === activityTypeValue);
        return item?.name === "سایر";
      },
      then: (schema) => schema.required("این فیلد الزامی است"),
      otherwise: (schema) => schema.notRequired(),
    }),

    siteAddress: Yup.string()
      .trim()
      .when([], {
        is: () => userKaryabiType === 3,
        then: (schema) =>
          schema
            .required("این فیلد الزامی است")
            .matches(
              /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+\.[a-zA-Z]{2,}.*$/,
              "فرمت آدرس سایت صحیح نیست"
            ),
        otherwise: (schema) => schema.notRequired(),
      }),

    phone: Yup.string()
      .required("این فیلد الزامی است")
      .matches(/^\d+$/, "فقط عدد مجاز است")
      .max(11, "حداکثر ۱۱ رقم مجاز است"),
    postCode: Yup.string()
      .required("این فیلد الزامی است")
      .matches(/^\d+$/, "فقط عدد مجاز است")
      .max(10, "حداکثر ۱۰ رقم مجاز است"),
    adress: Yup.string().required("این فیلد الزامی است"),
  });
  const [mainListForm, setMainListForm] = useState({
    province: "",
    city: "",
    country: "",
    employmentName: "",
    employmentEngName: "",
    activityType: "",
    specializedEmploymentType: "",
    karyabiActionTypeNameDesc: "",
    siteAddress: "",
    phone: "",
    postCode: "",
    adress: "",
  });

  useEffect(() => {
    const cookies = new Cookies();
    setUserVaziatCoo(cookies.get("userVaziatCo"));
  }, []);

  const isDisable = ![null, "D000", "K000", "D91", "K91"].includes(userVaziatCoo);
  const isDisableInAdress = ![null, "D000", "K000", "D91", "K91", "D051", "K051"].includes(userVaziatCoo);

  useEffect(() => {
    getEmploymentTypeList();
    getProEmploymentTypeList();
  }, []);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        await getProvincesList();
        await getCountryList();
        const url = `request/karyabiReq/${savedView}`;
        const res = await axiosReq(url, "get");

        if (res?.status === 200 || res?.status === 204) {
          const d = res.data.data;

          if (d.codePosti) {
            setPostalCodeInquiry(true);
          }
          getCityList(d?.karyabiLocCo?.substring(0, 2) + "00000000")

          setMainListForm({
            employmentName: d.karyabiname || "",
            employmentEngName: d.khCompanyName || "",
            activityType:
              d?.karyabiActionTypeName ?
                d?.karyabiActionTypeName
                : null,
            specializedEmploymentType:
              d?.karyabiTypeCo ?
                d?.karyabiTypeCo
                : null,
            siteAddress: d.website || "",
            phone: d.tel || "",
            postCode: d.codePosti || "",
            adress: d.addres || "",
            province:
              d?.karyabiLocCo
                ?
                d.karyabiLocCo.substring(0, 2) + "00000000"
                : null,
            city:
              d?.karyabiLocCo ?
                d?.karyabiLocCo
                : null,
            country:
              d?.countryId ?
                d?.countryId
                : null,
            karyabiActionTypeNameDesc: d.karyabiActionTypeNameDesc || "",


          });

          setResData(res.data.data);
          console.log('mmmmmmmm');
          console.log(resData?.karyabiTypeCo);
        }
      } catch (error) {
        console.log("error in get:", error);
      }
    };
    fetchInitialData();
  }, [savedView]);

  const searchAgencyNames = async (searchText, province, karyabiTypeCo) => {
    try {
      if (!searchText?.trim()) {
        setAgencySuggestions([]);
        return;
      }

      setAgencySearchLoading(true);

      const res = await axiosReq(
        `request/GetSimilarKaryabiNames?id=${savedView}&karyabiName=${encodeURIComponent(searchText)}&karyabiTypeCo=${karyabiTypeCo || ""}&ostanCode=${province || ""}`,
        "get"
      );

      if (res?.status === 200 || res?.status === 204) {
        setAgencySuggestions(res?.data?.data || []);
      } else {
        setAgencySuggestions([]);
      }
    } catch (err) {
      console.error("❌ Error searching agency names:", err);
      setAgencySuggestions([]);
    } finally {
      setAgencySearchLoading(false);
    }
  };

  const handlePostalCodeInquiry = async () => {
    try {
      const postalCode = mainListFormikRef.current?.values?.postCode;

      if (!postalCode) return;

      const res = await axiosReq(
        `auth/GetAddress?postalCode=${postalCode}`,
        "get"
      );

      if (res?.status === 200 || res?.status === 204) {
        const address = res?.data?.data || "";

        mainListFormikRef.current.setFieldValue("adress", address);

        setPostalCodeInquiry(true);
      }
      setPostalCodeInquiry(true);

    } catch (err) {
      console.error("❌ postal code inquiry error:", err);
    }
  };

  const getCountryList = async () => {
    if (countryResData) return;
    try {
      const res = await axiosReq("baseInfo/GetCountries", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.countryId, name: item.countryNameFa })
        });
        setCountryResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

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
  const getCityList = async (provinceId) => {
    try {
      const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceId}`, "get");
      if (res?.status === 200 || res?.status === 204) {
        const result = res.data.data.map(item => ({
          id: item.code,
          name: item.name,
        }));
        setCityResData(result);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };

  const getEmploymentTypeList = async () => {
    if (employmentTypeResData) return;
    try {
      const res = await axiosReq("baseInfo/GetTakhasos", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.id, name: item.takhasosName })
        });
        setEmploymentTypeResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  const getProEmploymentTypeList = async () => {
    if (proEmploymentTypeResData) return;
    try {
      const res = await axiosReq("baseInfo/GetKaryabiTypes", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.id, name: item.karyabiType })
        });
        setProEmploymentTypeResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  const handleAgencyNameChange = (e) => {
    const value = e.target.value;
    setAgencyName(value);
    updateSuggestions(value, selectedProvince);
  };

  const handleProvinceChange = (provinceObj) => {
    setSelectedProvince(provinceObj);
    setSelectedCounty(null);
    updateSuggestions(agencyName, provinceObj);
  };

  const handleCountyChange = (countyObj) => {
    setSelectedCounty(countyObj);
  };

  const handleJobTypeChange = (jobObj) => {
    setSelectedJobType(jobObj);
    if (jobObj?.name !== "سایر") {
      setCustomJobTypeTitle("");
    }
  };

  const updateSuggestions = (name, provinceObj) => {
    const trimmed = name.trim();
    if (!provinceObj || provinceObj.name !== "تهران" || trimmed.length < 2) {
      setSimilarNames([]);
      setIsDuplicate(false);
      return;
    }

    const lower = trimmed.toLowerCase();
    const similar = tehranAgencyNames.filter((item) =>
      item.toLowerCase().includes(lower)
    );
    setSimilarNames(similar.slice(0, 5));

    const duplicate = tehranAgencyNames.some(
      (item) => item.toLowerCase() === lower
    );
    setIsDuplicate(duplicate);
  };

  const currentCountyOptions =
    selectedProvince && countyOptionsByProvince[selectedProvince.name]
      ? countyOptionsByProvince[selectedProvince.name]
      : [];

  return (
    <Formik
      initialValues={mainListForm}
      validationSchema={mainListSchema}
      onSubmit={async (values) => {
        var coun = [];
        values.country.map((item) => {
          coun.push(item.id)
        })
        try {
          const payload = {
            addres: values.adress,
            khCompanyName: values.employmentEngName,
            karyabiname: values.employmentName,
            tel: values.phone,
            website: values.siteAddress,
            karyabiLocCo: values.city,
            countryId: coun,
            karyabiActionTypeName: values.activityType,
            karyabiActionTypeNameDesc: values.karyabiActionTypeNameDesc, // ✅
            karyabiTypeCo: values.specializedEmploymentType,
            codePosti: values.postCode,
          };

          console.log("SEND =>", payload);

          const res = await axiosReq(
            `request/karyabi/${savedView}`, // به‌جای 1125 از کوکی
            // "put",
            "post",
            payload                           // بدنه دقیقاً مثل curl
          );

          if (res?.status === 200 || res?.status === 204) {
            navigate("/user/requestInformation/form");
          } else {
            console.warn("Unexpected API structure:", res);
          }
        } catch (err) {
          console.error("❌ Error submitting form:", err);
        }
      }}
      enableReinitialize
      innerRef={mainListFormikRef}
    >
      {formik => {

        const {
          values,
          setFieldValue,
          errors,
          touched,
          setFieldTouched,
          handleSubmit,
          validateForm,
          setTouched,
        } = formik;
        const handleNextStep = async () => {
          const formErrors = await validateForm();
          console.log(formErrors)
          setTouched({
            sacrifice: true,
            province: true,
            employmentEngName: true,
            employmentName: true,
            city: true,
            country: true,
            phone: true,
            postCode: true,
            adress: true,
            siteAddress: true,
          });

          if (Object.keys(formErrors).length === 0) {

            handleSubmit();
          }
        };
        const selectedActivity = employmentTypeResData?.find(
          i => i.id === values.activityType
        );

        const isOtherActivity = selectedActivity?.name === "سایر";
        const handleSacrifice = (value) => {
          const list = values.sacrifice;

          if (list.includes(value)) {
            setFieldValue(
              "sacrifice",
              list.filter((i) => i !== value)
            );
          } else {
            setFieldValue("sacrifice", [...list, value]);
          }
        };

        return (
          <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] minxl:grid-cols-2 sm:grid-cols-1 grid grid-cols-3 gap-3">
            {/* ردیف اول: استان و شهرستان */}
            {userVaziatCoo === "D051" || userVaziatCoo === "K051" ?
              <div className="col-span-3 flex items-center">
                <Info red />
                <p className="font-IRANYekanBold text-darkRed mr-1">اطلاعات مکانی کاریابی رد شده. میتوانید آن را ویرایش کنید.</p>
              </div>
              : null
            }
            <div className="col-span-1 mt-[25px]">
              <MainInput2

                label={"استان محل فعالیت"}
                necessary
                onClick={getProvincesList}
                listBox={true}
                value={provincesResData?.find(c => c?.id == values.province) || null}
                onChange={(val) => {
                  setFieldValue("province", val.id)
                  getCityList(val.id)
                  console.log(val)
                  setFieldValue("city", null);
                }}
                // onBlur={() => mainListFormik.setFieldTouched("province", true)}
                error={touched.province && errors.province}
                defaultVal={values?.province}
                listItems={provincesResData}
                listBoxHolder={"انتخاب کنید"}
                disable={isDisable}
              />
            </div>
            <div className="col-span-1 mt-[25px]">
              <MainInput2
                disable={!values?.province || isDisable}
                label={"شهرستان محل فعالیت"}
                necessary
                onClick={getProvincesList}
                listBox={true}
                value={cityResData?.find(c => c?.id == values?.city) || null}
                onChange={val => setFieldValue("city", val.id)}
                // onBlur={() => mainListFormik.setFieldTouched("city", true)}
                error={touched.city && errors.city}
                listItems={cityResData}
                defaultVal={values?.city}
                listBoxHolder={"انتخاب کنید"}

              />
            </div>
            {
              userKaryabiType === 2 ?
                <div className="col-span-1 mt-[25px]">
                  <MainInput2
                    label={"کشور هدف"}
                    necessary
                    onClick={getCountryList}
                    listBox={true}
                    selectableListBox={true}
                    value={countryResData?.find(c => c?.id == values?.country) || null}
                    onChange={val => setFieldValue("country", val)}
                    // onBlur={() => mainListFormik.setFieldTouched("city", true)}
                    error={touched.country && errors.country}
                    listItems={countryResData}
                    defaultVal={values?.country}
                    listBoxHolder={"انتخاب کنید"}
                    disable={isDisable}

                  />
                </div>
                : null}

            {/* <div className="col-span-1 mt-[25px] minxl:hidden" /> */}
            {
              userKaryabiType === 2 ?
                <div className="col-span-1 mt-[25px]">
                  <MainInput2
                    label={"نام کاریابی (خارجی)"}
                    necessary
                    value={values.employmentEngName}
                    onChange={e => setFieldValue("employmentEngName", e.target.value)}
                    onBlur={() => setFieldTouched("employmentEngName", true)}
                    error={touched.employmentEngName && errors.employmentEngName}
                    holder={"Name in English"}
                    disable={isDisable} />
                </div>
                : null}
            <div className="col-span-1 mt-[25px]">
              {/* <MainInput2
                  disable={!values?.province}
                  label={"نام کاریابی"}
                  holder={"مثلا کاریابی نوین "}
                  info={true}
                  infoText={
                    "به کاربردن اسامی مهاجرتی، بین الملل، توریستی، گردشگری و نظایر آن در این سامانه مجاز نیست!"
                  }
                  value={values.employmentName}
                  onChange={e => setFieldValue("employmentName", e.target.value)}
                  onBlur={() => setFieldTouched("employmentName", true)}
                  error={touched.employmentName && errors.employmentName}
                /> */}
              <MainInput2
                disable={!values?.province || isDisable}
                label={"نام کاریابی"}
                necessary
                holder={"مثلا کاریابی نوین "}
                info={true}
                infoText={
                  "به کاربردن اسامی مهاجرتی، بین الملل، توریستی، گردشگری و نظایر آن در این سامانه مجاز نیست!"
                }
                value={values.employmentName}
                onChange={e => {
                  const value = e.target.value;
                  setFieldValue("employmentName", value);

                  if (searchTimeout.current) {
                    clearTimeout(searchTimeout.current);
                  }

                  if (!value || value.trim().length < 2) {
                    setAgencySuggestions([]);
                    return;
                  }

                  searchTimeout.current = setTimeout(() => {
                    searchAgencyNames(
                      value,
                      values.province,
                      resData?.karyabiTypeCo
                    );
                  }, 500);
                }}
                onBlur={() => setFieldTouched("employmentName", true)}
                error={touched.employmentName && errors.employmentName}
              />
              {values.employmentName?.trim().length >= 2 &&
                agencySuggestions?.length > 0 && (
                  <div className="w-full z-40 max-h-[180px] overflow-y-scroll mt-2 bg-white border border-borderColor rounded-[8px] p-2 shadow-sm">
                    {agencySearchLoading ? (
                      <p className="text-[13px] text-gray-500 font-IRANYekanMedium">
                        در حال جستجو...
                      </p>
                    ) : agencySuggestions?.length > 0 ? (
                      <ul className="space-y-2">
                        {agencySuggestions.map((item, index) => (
                          <li
                            key={index}
                            className="text-[13px] text-[#444] font-IRANYekanMedium border-b last:border-b-0 pb-2 last:pb-0"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    ) : null}</div>
                )}
            </div>


            {
              userKaryabiType === 2 ? null :
                <div className="col-span-1 mt-[25px]">
                  <MainInput2
                    onClick={getEmploymentTypeList}
                    listBox={true}
                    necessary
                    value={employmentTypeResData?.find(c => c?.id == values?.activityType) || null}
                    onChange={val => setFieldValue("activityType", val.id)}
                    defaultVal={values?.activityType}
                    // onBlur={() => mainListFormik.setFieldTouched("specializedEmploymentType", true)}
                    listItems={employmentTypeResData}
                    disable={isDisable}
                    listBoxHolder={"انتخاب کنید"}
                    label={"نوع فعالیت"}
                    error={touched.activityType && errors.activityType} />
                </div>
            }

            {/* {selectedJobType?.name === "سایر" && (
              <div className="mt-[25px] col-span-1">
                <MainInput2
                  label={"عنوان نوع کاریابی (سایر)"}
                  holder={"عنوان مورد نظر خود را وارد کنید"}
                  value={customJobTypeTitle}
                  onChange={(e) => setCustomJobTypeTitle(e.target.value)}
                />
              </div>
            )} */}

            {(isOtherActivity && userKaryabiType !== 2) && (
              <div className="mt-[25px] col-span-1">
                <MainInput2
                  label={"عنوان نوع فعالیت (سایر)"}
                  disable={isDisable}
                  necessary
                  holder={"عنوان مورد نظر خود را وارد کنید"}
                  value={values.karyabiActionTypeNameDesc}
                  onChange={(e) =>
                    setFieldValue("karyabiActionTypeNameDesc", e.target.value)
                  }
                  onBlur={() =>
                    setFieldTouched("karyabiActionTypeNameDesc", true)
                  }
                  error={
                    touched.karyabiActionTypeNameDesc &&
                    errors.karyabiActionTypeNameDesc
                  }
                />
              </div>
            )}
            {!isOtherActivity && (
              <div className="col-span-1 mt-[25px]">
                {/* <MainInput2
                label={"نام کاریابی به انگلیسی"}
                holder={"مثلا English Recruitment Agency"}
                info={true}
                infoText={
                  "به کاربردن اسامی مهاجرتی، بین الملل، توریستی، گردشگری و نظایر آن در این سامانه مجاز نیست!"
                }
                value={values.employmentEnglishName}
                onChange={e => setFieldValue("employmentEnglishName", e.target.value)}
                onBlur={() => setFieldTouched("employmentEnglishName", true)}
                error={touched.employmentEnglishName && errors.employmentEnglishName}
              /> */}
              </div>
            )}

            {selectedProvince?.name === "تهران" && similarNames.length > 0 && (
              <div className="col-span-3 mt-1">
                <div className="w-full max-w-[350px] bg-[#F9FAFB] border border-borderColor rounded-[8px] px-3 py-2">
                  <p className="text-[12px] font-IRANYekanBold mb-1">
                    نام‌های مشابه در استان تهران:
                  </p>
                  <ul className="list-disc pr-4">
                    {similarNames.map((name, idx) => (
                      <li
                        key={idx}
                        className="text-[12px] font-IRANYekanMedium text-[#555]"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="col-span-1 mt-[25px]">
              <MainInput2
                label={"نوع کاریابی"}
                necessary
                onClick={getProEmploymentTypeList}
                // listBox={true}
                disable={true}
                value={proEmploymentTypeResData?.find(c => c?.id == values?.specializedEmploymentType)?.name || null}
                onChange={val => setFieldValue("specializedEmploymentType", val.id)}
                defaultVal={values?.specializedEmploymentType}
                // onBlur={() => mainListFormik.setFieldTouched("specializedEmploymentType", true)}
                error={touched.specializedEmploymentType && errors.specializedEmploymentType}
                listItems={proEmploymentTypeResData}
                listBoxHolder={"انتخاب کنید"}
              />


            </div>

            <div className="col-span-1 mt-[25px]">
              <MainInput2
                label={"آدرس سایت"}
                necessary={userKaryabiType === 3}
                value={values.siteAddress}
                onChange={e => setFieldValue("siteAddress", e.target.value)}
                onBlur={() => setFieldTouched("siteAddress", true)}
                error={touched.siteAddress && errors.siteAddress}
                holder={"مثلا www.abcd.ir"}
                disable={isDisable}
              />
            </div>
            <div className="col-span-1 mt-[25px]">
              <MainInput2
                label={"شماره تلفن ثابت"}
                necessary={"true"}
                value={values.phone}
                onChange={e => setFieldValue("phone", e.target.value)}
                onBlur={() => setFieldTouched("phone", true)}
                error={touched.phone && errors.phone}
                holder={"مثلا 22*****"}
                disable={isDisableInAdress} />
            </div>

            {/* آدرس و کد پستی */}
            <div className="col-span-1 mt-[25px]">
              <MainInput2
                label={"کد پستی محل کاریابی "}
                necessary
                value={values.postCode}
                onChange={e => setFieldValue("postCode", e.target.value)}
                onBlur={() => setFieldTouched("postCode", true)}
                error={touched.postCode && errors.postCode}
                holder={"مثلا 1456987853"}
                disable={isDisableInAdress}
              />
            </div>

            {!postalCodeInquiry && (
              <div className="col-span-1 mt-[25px] flex items-end">
                <button
                  type="button"
                  onClick={handlePostalCodeInquiry}
                  className="h-[40px] px-[25px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow flex justify-center items-center"
                >
                  <p className="text-[18px] text-white font-IRANYekanExtra">
                    استعلام کدپستی
                  </p>
                </button>
              </div>
            )}

            {postalCodeInquiry && (
              <div className="col-span-3 minxl:col-span-2 sm:col-span-1 mt-[25px]">
                <div className="w-full">
                  <p className="text-[15px] font-IRANYekanBold mb-1">
                    آدرس استعلام گرفته شده * (در صورت نیاز می‌توانید این آدرس را
                    ویرایش کنید)
                  </p>
                  <div className="w-full flex">
                    {!normalAdressInput && (
                      <div className="w-full">
                        <MainInput2
                          disable={true}
                          value={values.adress}
                        />
                      </div>
                    )}
                    {normalAdressInput && (
                      <div className="w-full">
                        <MainInput2
                          value={values.adress}
                          onChange={e => setFieldValue("adress", e.target.value)}
                          onBlur={() => setFieldTouched("adress", true)}
                          error={touched.adress && errors.adress}
                          holder={
                            "تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3"
                          }
                        />
                      </div>
                    )}
                    {isDisableInAdress ? null :
                      <button
                        onClick={() => setNormalAdressInput((prev) => !prev)}
                        className="h-[40px] px-[20px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow mr-3 mt-2 flex justify-center items-center"
                      >
                        <Pen />
                        <p className="text-[18px] text-white font-IRANYekanExtra mr-[6px]">
                          ویرایش
                        </p>
                      </button>
                    }
                  </div>
                </div>

                <div className="w-full mt-10 flex xs:flex-col-reverse xs:items-end  justify-end items-center">
                  <button
                    onClick={() => navigate("/user/requestInformation/job")}
                    className="h-[48px] px-[26px] rounded-[5px] bg-lightBlue xs:ml-0 xs:mt-2 shadow-mainBlueButtonShadow ml-2"
                  >
                    <p className="text-[18px] text-white font-IRANYekanExtra">
                      گام قبلی
                    </p>
                  </button>
                  {isDisableInAdress ?
                    <button
                      onClick={() => navigate("/user/requestInformation/form")}
                      className={`h-[48px] px-[26px] q339:h-[60px] rounded-[5px] shadow-mainBlueButtonShadow ${isDuplicate
                        ? "bg-[#B0B0B0] cursor-not-allowed"
                        : "bg-mainBlue"
                        }`}
                    >
                      <p className="text-[18px] text-white font-IRANYekanExtra">
                        گام بعدی
                      </p>
                    </button>
                    :
                    <button
                      onClick={handleNextStep}
                      className={`h-[48px] px-[26px] q339:h-[60px] rounded-[5px] shadow-mainBlueButtonShadow ${isDuplicate
                        ? "bg-[#B0B0B0] cursor-not-allowed"
                        : "bg-mainBlue"
                        }`}
                    >
                      <p className="text-[18px] text-white font-IRANYekanExtra">
                        ثبت و رفتن به گام بعدی
                      </p>
                    </button>
                  }
                </div>
              </div>
            )}
          </div>

        );
      }}
    </Formik>
  )
}

export default UserRequestInformationEmploymentPage;
