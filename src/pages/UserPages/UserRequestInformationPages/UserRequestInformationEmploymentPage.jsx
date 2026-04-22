import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainInput2 } from "../../../components";
import Pen from "../../../assets/icons/UserIcon/Pen";
import { axiosReq } from "../../../commons/axiosReq";
import * as Yup from "yup";
import { useFormik } from "formik";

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

  const [agencyName, setAgencyName] = useState("");
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [similarNames, setSimilarNames] = useState([]);
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [provincesResData, setProvincesResData] = useState(null);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);

  const [selectedJobType, setSelectedJobType] = useState(null);
  const [customJobTypeTitle, setCustomJobTypeTitle] = useState("");

  const mainListSchema = Yup.object({
    province: Yup.object().required("این فیلد الزامی است"),
    city: Yup.object().required("این فیلد الزامی است"),
    employmentName: Yup.string().required("این فیلد الزامی است"),
    employmentEnglishName: Yup.string().required("این فیلد الزامی است"),
    activityType: Yup.string().required("این فیلد الزامی است"),
    specializedEmploymentType: Yup.object().required("این فیلد الزامی است"),
    // specializedEmploymentTypeOther: Yup.string().required("این فیلد الزامی است"),
    siteAddress: Yup.string().required("این فیلد الزامی است"),
    phone: Yup.string().required("این فیلد الزامی است"),
    postCode: Yup.string().required("این فیلد الزامی است"),
    adress: Yup.string().required("این فیلد الزامی است"),
  });
  const mainListForm = {
    province: "",
    city: "",
    employmentName: "",
    employmentEnglishName: "",
    activityType: "",
    specializedEmploymentType: "",
    specializedEmploymentTypeOther: "",
    siteAddress: "",
    phone: "",
    postCode: "",
    adress: "",
  };
  const mainListFormik = useFormik({
    initialValues: mainListForm,
    validationSchema: mainListSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          addres: values.adress,
          karyabiname: values.employmentName,
          tel: values.phone,
          website: values.siteAddress,
          karyabiLocCo: values.city.id,
          karyabiActionTypeName: values.specializedEmploymentType.id,
          karyabiTypeCo: values.activityType,
          codePosti: values.postCode
        };

        console.log("SEND =>", payload);
        const res = await axiosReq(
          "request/karyabi/1125",
          "put",
          { user: payload }
        );

        if ((res?.status === 200 || res?.status === 204)) {
          navigate("/user/requestInformation/form");
        } else {
          console.warn("Unexpected API structure:", res);
        }
      } catch (err) {
        console.error("❌ Error fetching alerts:", err);
      }
    },
  });

  const getProvincesList = async () => {
    if (provincesResData) return;
    try {
      const res = await axiosReq("baseInfo/GetProvinces", "get");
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
    <div className="w-full pb-[96px] pt-[40px] px-[100px] z940:px-[25px] minxl:grid-cols-2 sm:grid-cols-1 grid grid-cols-3 gap-3">
      {/* ردیف اول: استان و شهرستان */}
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"استان محل فعالیت"}
          onClick={getProvincesList}
          listBox={true}
          value={mainListFormik.values.province}
          onChange={val => mainListFormik.setFieldValue("province", val)}
          onBlur={() => mainListFormik.setFieldTouched("province", true)}
          error={mainListFormik.touched.province && mainListFormik.errors.province}
          listItems={provincesResData}
          listBoxHolder={"انتخاب کنید"}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"شهرستان محل فعالیت"}
          onClick={getProvincesList}
          listBox={true}
          value={mainListFormik.values.city}
          onChange={val => mainListFormik.setFieldValue("city", val)}
          onBlur={() => mainListFormik.setFieldTouched("city", true)}
          error={mainListFormik.touched.city && mainListFormik.errors.city}
          listItems={provincesResData}
          // listItems={currentCountyOptions}
          listBoxHolder={"انتخاب کنید"}
        // listBoxHolder={
        //   selectedProvince ? "انتخاب کنید" : "ابتدا استان را انتخاب کنید"
        // }
        // disable={!selectedProvince}
        // onChange={handleCountyChange}
        />
      </div>

      <div className="col-span-1 mt-[25px] minxl:hidden" />

      {/* ردیف دوم: نام کاریابی، نام انگلیسی، نوع فعالیت */}
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"نام کاریابی"}
          holder={"مثلا کاریابی نوین "}
          info={true}
          infoText={
            "به کاربردن اسامی مهاجرتی، بین الملل، توریستی، گردشگری و نظایر آن در این سامانه مجاز نیست!"
          }
          value={mainListFormik.values.employmentName}
          onChange={e => mainListFormik.setFieldValue("employmentName", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("employmentName", true)}
          error={mainListFormik.touched.employmentName && mainListFormik.errors.employmentName}
        // value={agencyName}
        // onChange={handleAgencyNameChange}
        // error={!!agencyName && isDuplicate && selectedProvince?.name === "تهران"}
        // errorText={
        //   selectedProvince?.name === "تهران"
        //     ? "این نام قبلاً در استان تهران ثبت شده است. لطفاً نام دیگری انتخاب کنید."
        //     : "برای اعمال محدودیت، استان تهران را انتخاب کنید."
        // }
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"نام کاریابی به انگلیسی"}
          holder={"مثلا English Recruitment Agency"}
          info={true}
          infoText={
            "به کاربردن اسامی مهاجرتی، بین الملل، توریستی، گردشگری و نظایر آن در این سامانه مجاز نیست!"
          }
          value={mainListFormik.values.employmentEnglishName}
          onChange={e => mainListFormik.setFieldValue("employmentEnglishName", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("employmentEnglishName", true)}
          error={mainListFormik.touched.employmentEnglishName && mainListFormik.errors.employmentEnglishName}
        />
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"نوع فعالیت"}
          holder={"مثلا دبیر"}
          value={mainListFormik.values.activityType}
          onChange={e => mainListFormik.setFieldValue("activityType", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("activityType", true)}
          error={mainListFormik.touched.activityType && mainListFormik.errors.activityType} />
      </div>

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
          label={"نوع کاریابی تخصصی"}
          // listBox={true}
          onClick={getEmploymentTypeList}
          listBox={true}
          value={mainListFormik.values.specializedEmploymentType}
          onChange={val => mainListFormik.setFieldValue("specializedEmploymentType", val)}
          onBlur={() => mainListFormik.setFieldTouched("specializedEmploymentType", true)}
          error={mainListFormik.touched.specializedEmploymentType && mainListFormik.errors.specializedEmploymentType}
          listItems={employmentTypeResData}
          // listItems={jobTypeOptions}
          listBoxHolder={"انتخاب کنید"}
        // onChange={handleJobTypeChange}
        />

        {selectedJobType?.name === "سایر" && (
          <div className="mt-[25px]">
            <MainInput2
              label={"عنوان نوع کاریابی (سایر)"}
              holder={"عنوان مورد نظر خود را وارد کنید"}
              value={customJobTypeTitle}
              onChange={(e) => setCustomJobTypeTitle(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"آدرس سایت"}
          value={mainListFormik.values.siteAddress}
          onChange={e => mainListFormik.setFieldValue("siteAddress", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("siteAddress", true)}
          error={mainListFormik.touched.siteAddress && mainListFormik.errors.siteAddress}
          holder={"مثلا www.abcd.ir"}
        />
      </div>
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"شماره تلفن ثابت"}
          necessary={"true"}
          value={mainListFormik.values.phone}
          onChange={e => mainListFormik.setFieldValue("phone", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("phone", true)}
          error={mainListFormik.touched.phone && mainListFormik.errors.phone}
          holder={"مثلا 22*****"} />
      </div>

      {/* آدرس و کد پستی */}
      <div className="col-span-1 mt-[25px]">
        <MainInput2
          label={"کد پستی محل کاریابی "}
          value={mainListFormik.values.postCode}
          onChange={e => mainListFormik.setFieldValue("postCode", e.target.value)}
          onBlur={() => mainListFormik.setFieldTouched("postCode", true)}
          error={mainListFormik.touched.postCode && mainListFormik.errors.postCode}
          holder={"مثلا 1456987853"}
        />
      </div>

      {!postalCodeInquiry && (
        <div className="col-span-1 mt-[25px] flex items-end">
          <button
            onClick={() => setPostalCodeInquiry((prev) => !prev)}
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
              آدرس استعلام گرفته شده (در صورت نیاز می‌توانید این آدرس را
              ویرایش کنید)
            </p>
            <div className="w-full flex">
              {!normalAdressInput && (
                <div className="w-full">
                  <MainInput2
                    disable={true}
                    value={
                      "تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3"
                    }
                  />
                </div>
              )}
              {normalAdressInput && (
                <div className="w-full">
                  <MainInput2
                    value={mainListFormik.values.adress}
                    onChange={e => mainListFormik.setFieldValue("adress", e.target.value)}
                    onBlur={() => mainListFormik.setFieldTouched("adress", true)}
                    error={mainListFormik.touched.adress && mainListFormik.errors.adress}
                    holder={
                      "تهران،تهران،منطقه 5،اشرفی اصفهانی،خیابان نوری،کوچه زارع،پلاک 5 واحد 3"
                    }
                  />
                </div>
              )}
              <button
                onClick={() => setNormalAdressInput((prev) => !prev)}
                className="h-[40px] px-[20px] rounded-[5px] bg-mainOrange shadow-mainBlueButtonShadow mr-3 mt-2 flex justify-center items-center"
              >
                <Pen />
                <p className="text-[18px] text-white font-IRANYekanExtra mr-[6px]">
                  ویرایش
                </p>
              </button>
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
            <button
              // onClick={() =>
              //   !isDuplicate &&
              //   navigate("/user/requestInformation/uploadDocuments")
              // }
              onClick={mainListFormik.handleSubmit}
              className={`h-[48px] px-[26px] q339:h-[60px] rounded-[5px] shadow-mainBlueButtonShadow ${isDuplicate
                ? "bg-[#B0B0B0] cursor-not-allowed"
                : "bg-mainBlue"
                }`}
            >
              <p className="text-[18px] text-white font-IRANYekanExtra">
                ثبت و رفتن به گام بعدی
              </p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserRequestInformationEmploymentPage;
