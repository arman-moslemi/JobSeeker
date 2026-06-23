import React, { useState, useEffect, useMemo } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";
import { apiUrl } from "../../../commons/inFormTypes";
import ExportExcel from "../ExcelExportModal";

// نوع کاریابی
const jobTypeOptions = [
  { id: 0, name: "همه انواع کاریابی" },
  { id: 1, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 2, name: "کاریابی خارجی" },
];

// نوع مجوز
const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
  // { id: 3, name: "اصلاح" },
  // { id: 4, name: "توسعه" },
  // { id: 5, name: "بهسازی" },
  // { id: 6, name: "انتقال" },
  // { id: 8, name: "تعلیق" },
  // { id: 9, name: "ابطال" },
  // { id: 10, name: "لغو" },
];

const DetailBox2 = ({ provinceKey, provinceName }) => {
  const [activeTab, setActiveTab] = useState("real");
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [userCityResData, setUserCityResData] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);
  const getCityList = async (provinceId) => {

    try {
      const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceKey}`, "get");
      if (res?.status === 200 || res?.status === 204) {
        var cit = [{ id: 0, name: "همه شهرستانها" }]
        res.data.data.map(item => (

          cit.push({
            id: item.code,
            name: item.name,
          })));
        setUserCityResData(cit);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };
    useEffect(() => {
      getCityList();
    }, [])
  // ✅ API CALL
  const getList = async () => {
    setLoading(true);
    try {
      const url =
        "setad/GetIssuedLicenseByMoarefiname" +
        "?ostanCode=" + (provinceKey || "") +
        "&search=" + (searchText || "") +
        "&karyabiTypeId=" + (selectedJobType?.id || 0) +
        "&shahrestanCode=" + (selectedCity?.id || 0) +
        "&requestTypeId=" + (selectedLicenseType?.id || 0) +
        "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");
      const apiData = res?.data?.data?.data || [];

      const mapped = apiData.map((x, index) => ({
        row: (
          <div className="w-full flex justify-start">
            <p>{x.row}</p>
          </div>
        ),
        city: (
          <div className="w-full flex justify-start">
            <p>{x.ostan}</p>
          </div>
        ),
        fullName: (
          <div className="w-full flex justify-start">
            <p>{x.fullName}</p>
          </div>
        ),
        nationalId: (
          <div className="w-full flex justify-start">
            <p>{x.nationalCode}</p>
          </div>
        ),
        agencyName: (
          <div className="w-full flex justify-start">
            <p>{x.karyabiName}</p>
          </div>
        ),
        jobType: (
          <div className="w-full flex justify-center">
            <p>{x.karyabiType}</p>
          </div>
        ),
        licenseType: (
          <div className="w-full flex justify-center">
            <p>{x.requestType}</p>
          </div>
        ),
        mobile: (
          <div className="w-full flex justify-center">
            <p>{x.mobile}</p>
          </div>
        ),
        specialty: (
          <div className="w-full flex justify-center">
            <p>{x.takhasos}</p>
          </div>
        ),
        referredBy: (
          <div className="w-full flex justify-center">
            <p>{x.moarefiTitle}</p>
          </div>
        ),
      }));

      setRows(mapped);
      setCount(res?.data?.data?.count || 0);
    } catch (err) {
      console.error("❌ API Error:", err);
      setRows([]);
      setCount(0);
      setLoading(false);

    } finally {
      setLoading(false);
    }
  };

  // ✅ useEffect
  useEffect(() => {
    if (!provinceKey) return;
    getList();
  }, [
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
    activeTab,
    selectedCity
  ]);
  const exportUrl = useMemo(() => {
    return (
      apiUrl + "setad/GetIssuedLicenseByMoarefiname" +
      "?ostanCode=" + (provinceKey || "") +
      "&search=" + (searchText || "") +
      "&karyabiTypeId=" + (selectedJobType?.id || 0) +
      "&shahrestanCode=" + (selectedCity?.id || 0) +
      "&requestTypeId=" + (selectedLicenseType?.id || 0) +
      "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + 1 +
      "&pageSize=" + 10000
    );
  }, [
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
    activeTab,
    selectedCity
  ]);
  const identityLabel =
    activeTab === "real" ? "کد ملی" : "شناسه ملی / شماره ثبت";

  const columns = [
    { name: "row", title: <p>ردیف</p> },
    { name: "city", title: <p>شهرستان</p> },
    { name: "fullName", title: <p>نام و نام خانوادگی</p> },
    { name: "nationalId", title: <p>{identityLabel}</p> },
    { name: "agencyName", title: <p>نام کاریابی</p> },
    { name: "jobType", title: <p>نوع کاریابی</p> },
    { name: "licenseType", title: <p>نوع مجوز</p> },
    { name: "mobile", title: <p>موبایل</p> },
    { name: "specialty", title: <p>تخصص</p> },
    { name: "referredBy", title: <p>معرفی شده از</p> },
  ];

  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
      tab: activeTab,
      jobType: selectedJobType,
      licenseType: selectedLicenseType,
      fromDate,
      toDate,
      provinceKey,
      provinceName,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">
        {/* تب‌ها */}
        <div className="w-full flex justify-center mb-8 gap-2">
          <button
            type="button"
            onClick={() => { setActiveTab("real"); setPage(1) }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${activeTab === "real"
                ? "bg-mainBlue text-white"
                : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقیقی
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("legal"); setPage(1) }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${activeTab === "legal"
                ? "bg-mainBlue text-white"
                : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقوقی
          </button>
        </div>

        {/* سرچ بالای فیلترها */}
        <div className="w-full flex justify-start mb-6">
          <div className="w-full max-w-[460px]">
            <MainInput2
              holder="جستجو بر اساس نام و نام خانوادگی متقاضی، کد ملی و نام کاریابی و ..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              label={'جستجو'}
            />
          </div>
        </div>

        {/* فیلترها + دکمه اکسل */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[300px]">

              <MainInput2
                label={'(شهرستان)'}
                listBox={true}
                onChange={setSelectedCity}
                listItems={userCityResData}
                listBoxHolder={'انتخاب کنید'}
              />
            </div>
            <div className="w-[200px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                listBoxHolder="..."
                onChange={setSelectedJobType}
              />
            </div>

            <div className="w-[200px]">
              <MainInput2
                label="نوع مجوز"
                listBox
                listItems={licenseTypeOptions}
                listBoxHolder="..."
                onChange={setSelectedLicenseType}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="از تاریخ"
                date
                value={fromDate}
                onChange={setFromDate}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="تا تاریخ"
                date
                value={toDate}
                onChange={setToDate}
              />
            </div>
          </div>

          <div className="w-[220px]">
            <MainButton
              label="دانلود خروجی اکسل"
              icon={<Analysis />}


              onClick={() => setExcelOpen(true)}
            />
          </div>
        </div>

        {/* جدول */}
        <MainTable2
          data={rows}
          columns={columns}
          count={count}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          loading={loading}
        />
      </div>
      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={columns}
              fileName="گزارش مجوزهای صادره به تفکیک معرفی‌نامه.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((x, idx) => ({
                  row: idx + 1,
                  id: x.row ?? idx,
                  city: x.ostan,

                  fullName: x.fullName,
                  nationalId: x.nationalCode,
                  agencyName: x.karyabiName
                  ,
                  jobType: x.karyabiType,
                  licenseType: x.requestType
                  ,
                  mobile: x.mobile
                  ,
                  specialty: x.takhasos,
                  referredBy: x.moarefiTitle,
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox2;
