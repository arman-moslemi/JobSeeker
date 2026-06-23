import React, { useMemo, useState, useEffect } from "react";
import { MainButton, MainInput2, MainTable2, MainModal } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../ExcelExportModal";
import { apiUrl } from "../../../commons/inFormTypes";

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

// دیتای تستی برای شخص حقیقی
const mockRealRows = (provinceName) => {
  if (!provinceName) return [];

  return [
    {
      id: 1,
      city: "تهران",
      fullName: "علی ایزدی",
      nationalId: "00201422345",
      agencyName: "توسعه هوشمند ویزا ایرانیان",
      jobType: "الکترونیکی",
      licenseType: "صدور",
      mobile: "09120865399",
      specialty: "فعالیت‌های خدماتی و...",
    },
    {
      id: 2,
      city: "تهران",
      fullName: "علی ایزدی",
      nationalId: "00201422345",
      agencyName: "توسعه هوشمند ویزا ایرانیان",
      jobType: "الکترونیکی",
      licenseType: "صدور",
      mobile: "09120865399",
      specialty: "فعالیت‌های خدماتی و...",
    },
  ];
};

// دیتای تستی برای شخص حقوقی
const mockLegalRows = (provinceName) => {
  if (!provinceName) return [];

  return [
    {
      id: 1,
      city: "تهران",
      fullName: "شرکت توسعه هوشمند ویزا ایرانیان",
      nationalId: "10123456789", // شناسه ملی / شماره ثبت
      agencyName: "توسعه هوشمند ویزا ایرانیان",
      jobType: "الکترونیکی",
      licenseType: "صدور",
      mobile: "02122445566",
      specialty: "فعالیت‌های خدماتی و...",
    },
  ];
};

const DetailBox1 = ({ provinceKey, provinceName }) => {
  const [activeTab, setActiveTab] = useState("real"); // "real" | "legal"
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  // const [provinceName, setProvinceName] = useState("");
  const [excelOpen, setExcelOpen] = useState(false);
  const [userCityResData, setUserCityResData] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  // ----- state دیتا -----
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);


  // داده‌ی پایه بر اساس تب
  const baseRows = useMemo(
    () =>
      activeTab === "real"
        ? mockRealRows(provinceName)
        : mockLegalRows(provinceName),
    [activeTab, provinceName]
  );

  // فیلتر ساده بر اساس سرچ و نوع‌ها
  const filteredRows = useMemo(() => {
    return baseRows.filter((r) => {
      // سرچ روی نام، کدملی/شناسه، نام کاریابی
      if (searchText) {
        const q = searchText.trim();
        const haystack = `${r.fullName} ${r.nationalId} ${r.agencyName}`;
        if (!haystack.includes(q)) return false;
      }

      if (
        selectedJobType &&
        selectedJobType.name !== "همه انواع کاریابی" &&
        r.jobType !== selectedJobType.name
      ) {
        return false;
      }

      if (
        selectedLicenseType &&
        selectedLicenseType.name !== "همه انواع مجوز" &&
        r.licenseType !== selectedLicenseType.name
      ) {
        return false;
      }

      // فیلتر تاریخ فعلاً پیاده‌سازی نشده؛ بعداً می‌تونی روی فیلد تاریخ دیتارو چک کنی
      return true;
    });
  }, [baseRows, searchText, selectedJobType, selectedLicenseType]);

  const identityLabel =
    activeTab === "real" ? "کد ملی" : "شناسه ملی / شماره ثبت";

  const columns = [
    {
      name: "row",
      title: (
        <div className="w-full flex justify-start">
          <p>ردیف</p>
        </div>
      ),
    },
    {
      name: "city",
      title: (
        <div className="w-full flex justify-start">
          <p>شهرستان</p>
        </div>
      ),
    },
    {
      name: "fullName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام و نام خانوادگی</p>
        </div>
      ),
    },
    {
      name: "nationalId",
      title: (
        <div className="w-full flex justify-start">
          <p>{identityLabel}</p>
        </div>
      ),
    },
    {
      name: "agencyName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام کاریابی</p>
        </div>
      ),
    },
    {
      name: "jobType",
      title: (
        <div className="w-full flex justify-center">
          <p>نوع کاریابی</p>
        </div>
      ),
    },
    {
      name: "licenseType",
      title: (
        <div className="w-full flex justify-center">
          <p>نوع مجوز</p>
        </div>
      ),
    },
    {
      name: "mobile",
      title: (
        <div className="w-full flex justify-center">
          <p>موبایل</p>
        </div>
      ),
    },
    {
      name: "specialty",
      title: (
        <div className="w-full flex justify-center">
          <p>تخصص</p>
        </div>
      ),
    },
  ];

  const tableData = filteredRows.map((item, index) => ({
    row: (
      <div className="w-full flex justify-start">
        <p>{index + 1}</p>
      </div>
    ),
    city: (
      <div className="w-full flex justify-start">
        <p>{item.city}</p>
      </div>
    ),
    fullName: (
      <div className="w-full flex justify-start">
        <p>{item.fullName}</p>
      </div>
    ),
    nationalId: (
      <div className="w-full flex justify-start">
        <p>{item.nationalId}</p>
      </div>
    ),
    agencyName: (
      <div className="w-full flex justify-start">
        <p>{item.agencyName}</p>
      </div>
    ),
    jobType: (
      <div className="w-full flex justify-center">
        <p>{item.jobType}</p>
      </div>
    ),
    licenseType: (
      <div className="w-full flex justify-center">
        <p>{item.licenseType}</p>
      </div>
    ),
    mobile: (
      <div className="w-full flex justify-center">
        <p>{item.mobile}</p>
      </div>
    ),
    specialty: (
      <div className="w-full flex justify-center">
        <p>{item.specialty}</p>
      </div>
    ),
  }));

  // const handleDownloadExcel = () => {
  //   console.log("Download Excel with filters:", {
  //     tab: activeTab,
  //     jobType: selectedJobType,
  //     licenseType: selectedLicenseType,
  //     fromDate,
  //     toDate,
  //     provinceKey,
  //     provinceName,
  //   });
  // };
  // ----- تابع گرفتن دیتا از API -----
  const getList = async () => {
    setLoading(true);
    try {
      const url =
        "setad/GetIssuedLicenseByTakhasos" +
        "?ostanCode=" + (provinceKey || "") +
        // "?ostanCode=" + ( "") +
        "&shahrestanCode=" + (selectedCity?.id || 0) +
        "&search=" + (searchText || "") +
        "&karyabiTypeId=" + (selectedJobType?.id || 0) +
        "&requestTypeId=" + (selectedLicenseType?.id || 0) +
        "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;
      const res = await axiosReq(url, "get");
      const apiData = res?.data?.data?.data || [];

      const mapped = apiData.map((x, idx) => ({
        row: idx + 1,
        id: x.row ?? idx,
        city: x.ostan,
        fullName: x.fullName,
        nationalId: x.nationalCode,
        agencyName: x.karyabiName,
        jobType: x.karyabiType,
        licenseType: x.requestType,
        mobile: x.mobile,
        specialty: x.takhasos,
      }));

      setRows(mapped);
      setCount(res?.data?.data?.count || 0);
    } catch (err) {
      console.error("❌ خطا در واکشی داده‌ها:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };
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
  // ----- اجرا هنگام تغییر فیلترها -----
  useEffect(() => {
    getList();
  }, [provinceKey, searchText, selectedJobType, selectedLicenseType, fromDate, toDate, page, row, activeTab, selectedCity]);
  const exportUrl = useMemo(() => {
    return (
      "setad/GetIssuedLicenseByTakhasos" +
      "?ostanCode=" + (provinceKey || "") +
      "&search=" + (searchText || "") +
      "&shahrestanCode=" + (selectedCity?.id || 0) +
      "&karyabiTypeId=" + (selectedJobType?.id || 0) +
      "&requestTypeId=" + (selectedLicenseType?.id || 0) +
      "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=1&pageSize=100000"
    );
  }, [
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    activeTab,
    selectedCity
  ]);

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


              onClick={() => setExcelOpen(true)} // ✅ باز کردن modal
            />
          </div>
          {/* <button
            onClick={() => {
              console.log(88)
              setFromDate(undefined);
              setToDate(undefined);
            }}
            className="px-4 py-2 bg-red-500 text-black rounded"
          >
            پاک کردن تاریخ‌ها
          </button> */}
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
              fileName="گزارش مجوزهای صادره به تفکیک تخصص.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((x, idx) => ({
                  row: idx + 1,
                  id: x.row ?? idx,
                  city: x.ostan,
                  fullName: x.fullName,
                  nationalId: x.nationalCode,
                  agencyName: x.karyabiName,
                  jobType: x.karyabiType,
                  licenseType: x.requestType,
                  mobile: x.mobile,
                  specialty: x.takhasos,
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox1;
