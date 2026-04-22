import React, { useMemo, useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../components";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import Date from "../../assets/icons/UserIcon/Date";
import Eye from "../../assets/icons/UserIcon/Eye";

// گزینه‌های موک برای فیلترها
const provinceOptions = [
  { id: 0, name: "همه استان‌ها" },
  { id: 1, name: "تهران" },
  { id: 2, name: "اصفهان" },
];

const jobTypeOptions = [
  { id: 1, name: "همه انواع کاریابی" },
  { id: 2, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 5, name: "کاریابی خارجی" },
];

const licenseTypeOptions = [
  { id: 1, name: "همه انواع مجوز" },
  { id: 2, name: "صدور" },
  { id: 3, name: "تمدید" },
];

const statusOptions = [
  { id: 1, name: "همه وضعیت‌ها" },
  { id: 2, name: "در انتظار بررسی اولیه مدارک" },
  { id: 3, name: "رفع نقص شده" },
  { id: 4, name: "در انتظار بارگذاری صورت‌جلسه" },
  { id: 5, name: "تکمیل‌شده" },

];

// دیتای تستی جدول
const mockRows = () => [
  {
    id: 1,
    province: "تهران",
    city: "تهران",
    fullName: "علی رسول زاده ",
    nationalId: "00201422345",
    agencyName: "توسعه هوشمند ورنا ایرانیان",
    jobType: "داخلی - الکترونیکی",
    licenseType: "صدور ",
    appealDate: "1404/05/12",
    requestStatus: "در انتظار بررسی اولیه مدارک",
  },
];

const CentralSubmittedAppeals = () => {
  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const baseRows = useMemo(() => mockRows(), []);

  const filteredRows = useMemo(() => {
    return baseRows.filter((r) => {
      if (
        selectedProvince &&
        selectedProvince.name !== "همه استان‌ها" &&
        r.province !== selectedProvince.name
      ) {
        return false;
      }

      if (
        selectedJobType &&
        selectedJobType.name !== "همه انواع کاریابی" &&
        !r.jobType.includes(selectedJobType.name.replace("کاریابی ", ""))
      ) {
        return false;
      }

      if (
        selectedLicenseType &&
        selectedLicenseType.name !== "همه انواع مجوز" &&
        !r.licenseType.includes(selectedLicenseType.name)
      ) {
        return false;
      }

      if (
        selectedStatus &&
        selectedStatus.name !== "همه وضعیت‌ها" &&
        r.requestStatus !== selectedStatus.name
      ) {
        return false;
      }

      if (searchText) {
        const q = searchText.trim();
        const haystack = `${r.fullName} ${r.nationalId} ${r.agencyName}`;
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    baseRows,
    selectedProvince,
    selectedJobType,
    selectedLicenseType,
    selectedStatus,
    searchText,
  ]);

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
      name: "province",
      title: (
        <div className="w-full flex justify-start">
          <p>استان</p>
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
          <p>کد ملی</p>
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
      name: "appealDate",
      title: (
        <div className="w-full flex justify-center">
          <p>تاریخ ثبت اعتراض</p>
        </div>
      ),
    },
    {
      name: "requestStatus",
      title: (
        <div className="w-full flex justify-center">
          <p>وضعیت درخواست</p>
        </div>
      ),
    },
    {
      name: "view",
      title: (
        <div className="w-full flex justify-center">
          <p>مشاهده</p>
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
    province: (
      <div className="w-full flex justify-start">
        <p>{item.province}</p>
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
    appealDate: (
      <div className="w-full flex justify-center">
        <p>{item.appealDate}</p>
      </div>
    ),
    requestStatus: (
      <div className="w-full flex justify-center">
        <p>{item.requestStatus}</p>
      </div>
    ),
    view: (
      <div className="w-full flex justify-center">
        <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
          <Eye color="#F6AE2D" />
        </button>
      </div>
    ),
  }));

  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
      province: selectedProvince,
      jobType: selectedJobType,
      licenseType: selectedLicenseType,
      status: selectedStatus,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        {/* ردیف بالا: دکمه گزارش‌گیری + سرچ */}
        <div className="w-full flex items-center justify-between mb-6">
        <div className="w-full max-w-[480px]">
            <MainInput2
              label="جستجو"
              holder="جستجو بر اساس نام و نام خانوادگی متقاضی، کدملی و نام کاریابی و ..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <div className="w-[180px]">
            <MainButton
              label="گزارش‌گیری"
              icon={<Analysis />}
              onClick={handleDownloadExcel}
            />
          </div>

      
        </div>

        {/* فیلترها: استان، نوع کاریابی، نوع مجوز، وضعیت، از/تا تاریخ */}
        <div className="w-full grid grid-cols-6 gap-2 mb-6">
          <div className="col-span-1">
            <MainInput2
              label="استان"
              listBox
              listItems={provinceOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setSelectedProvince}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              label="نوع کاریابی"
              listBox
              listItems={jobTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setSelectedJobType}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              label="نوع مجوز"
              listBox
              listItems={licenseTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setSelectedLicenseType}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              label="وضعیت"
              listBox
              listItems={statusOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setSelectedStatus}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              label="از تاریخ"
              date
              leftIcon={<Date />}
              value={fromDate}
              onChange={setFromDate}
            />
          </div>

          <div className="col-span-1">
            <MainInput2
              label="تا تاریخ"
              date
              leftIcon={<Date />}
              value={toDate}
              onChange={setToDate}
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

export default CentralSubmittedAppeals;
