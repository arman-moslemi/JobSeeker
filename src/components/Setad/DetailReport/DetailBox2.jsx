import React, { useMemo, useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// نوع کاریابی
const jobTypeOptions = [
  { id: 1, name: "همه انواع کاریابی" },
  { id: 2, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 5, name: "کاریابی خارجی" },
];

// نوع مجوز
const licenseTypeOptions = [
  { id: 1, name: "همه انواع مجوز" },
  { id: 2, name: "صدور" },
  { id: 3, name: "تمدید" },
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
      specialty: "فعالیت های خدماتی و...",
      referredBy: "بهزیستی",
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
      specialty: "فعالیت های خدماتی و...",
      referredBy: "بهزیستی",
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
      nationalId: "10123456789",
      agencyName: "توسعه هوشمند ویزا ایرانیان",
      jobType: "الکترونیکی",
      licenseType: "صدور",
      mobile: "02122445566",
      specialty: "فعالیت های خدماتی و...",
      referredBy: "بهزیستی",
    },
  ];
};

const DetailBox2 = ({ provinceKey, provinceName }) => {
  const [activeTab, setActiveTab] = useState("real"); // "real" | "legal"
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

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

      // فیلتر تاریخ رو بعداً می‌تونی روی فیلد تاریخ واقعی اعمال کنی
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
    {
      name: "referredBy",
      title: (
        <div className="w-full flex justify-center">
          <p>معرفی شده از</p>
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
    referredBy: (
      <div className="w-full flex justify-center">
        <p>{item.referredBy}</p>
      </div>
    ),
  }));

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
            onClick={() => setActiveTab("real")}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${
                activeTab === "real"
                  ? "bg-mainBlue text-white"
                  : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقیقی
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("legal")}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${
                activeTab === "legal"
                  ? "bg-mainBlue text-white"
                  : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقوقی
          </button>
        </div>

        {/* سرچ وسط صفحه */}
        <div className="w-full flex justify-start mb-6">
          <div className="w-full max-w-[480px]">
            <MainInput2
            label={'جستجو'}
              holder="جستجو بر اساس نام و نام خانوادگی متقاضی، کدملی و نام کاریابی و ..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>

        {/* فیلترها + دکمه اکسل */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          {/* دکمه اکسل در سمت راست تصویر (سمت چپِ UI) */}
         

          {/* فیلترها */}
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[200px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                listBoxHolder="نوع کاریابی"
                onChange={setSelectedJobType}
              />
            </div>

            <div className="w-[200px]">
              <MainInput2
                label="نوع مجوز"
                listBox
                listItems={licenseTypeOptions}
                listBoxHolder="نوع مجوز"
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
              
              onClick={handleDownloadExcel}
            />
          </div>
        </div>

        {/* جدول */}
        <MainTable2
          data={tableData}
          columns={columns}
          count={tableData.length}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
        />
      </div>
    </div>
  );
};

export default DetailBox2;
