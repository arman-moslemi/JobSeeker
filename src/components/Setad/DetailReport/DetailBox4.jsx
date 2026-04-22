// src/components/Boxes/DetailBox4.jsx
import React, { useMemo, useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Cross from "../../../assets/icons/UserIcon/Cross";
import Download from "../../../assets/icons/UserIcon/Download";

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

// دیتای تستی شبیه موکاپ
const mockRows = (provinceName) => {
  if (!provinceName) return [];

  return [
    {
      id: 1,
      city: "تهران",
      fullName: "علی رسوا‌زاده آشتی",
      nationalId: "00201422345",
      agencyName: "توسعه هوشمند ورنا ایرانیان",
      jobType: "داخلی - الکترونیکی",
      licenseType: "صدور مجوز کاریابی",
      mobile: "09120865399",
      referredBy: "اداره کل بهزیستی",
      oldAgency: true,
    },
    {
      id: 2,
      city: "تهران",
      fullName: "علی رسوا‌زاده آشتی",
      nationalId: "00201422345",
      agencyName: "توسعه هوشمند ورنا ایرانیان",
      jobType: "داخلی - الکترونیکی",
      licenseType: "صدور مجوز کاریابی",
      mobile: "09120865399",
      referredBy: "اداره کل بهزیستی",
      oldAgency: false,
    },
  ];
};

const DetailBox4 = ({ provinceKey, provinceName }) => {
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const baseRows = useMemo(
    () => mockRows(provinceName),
    [provinceName]
  );

  // فیلتر ساده مثل باکس ۳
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

      // فیلتر تاریخ رو بعدا روی فیلد تاریخ واقعی می‌تونی اضافه کنی
      return true;
    });
  }, [baseRows, searchText, selectedJobType, selectedLicenseType]);

  // ستون‌ها طبق تصویر جدید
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
      name: "mobile",
      title: (
        <div className="w-full flex justify-center">
          <p>موبایل</p>
        </div>
      ),
    },
    {
      name: "referredBy",
      title: (
        <div className="w-full flex justify-center">
          <p>نهاد معرفی کننده</p>
        </div>
      ),
    },
    {
      name: "oldAgency",
      title: (
        <div className="w-full flex justify-center">
          <p>کاریابی قدیمی</p>
        </div>
      ),
    },
    {
      name: "operation",
      title: (
        <div className="w-full flex justify-center">
          <p>عملیات</p>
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
    referredBy: (
      <div className="w-full flex justify-center">
        <p>{item.referredBy}</p>
      </div>
    ),
    oldAgency: (
      <div className="w-full flex justify-center">
        {item.oldAgency ? (
          <div className="bg-lightGreen w-[40px] h-[40px] rounded-full flex items-center justify-center">
            <Ok />
          </div>
        ) : (
          <div className="bg-lightRed w-[40px] h-[40px] rounded-full flex items-center justify-center">
            <Cross stroke="#c00000" />
          </div>
        )}
      </div>
    ),
    operation: (
      <div className="w-full flex justify-center gap-2">
        <button className="w-[40px] h-[40px] rounded-full bg-lightBlue flex items-center justify-center">
          <Download />
        </button>
        <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
          <Eye color={"#F6AE2D"} />
        </button>
      </div>
    ),
  }));

  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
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
        {/* دکمه اکسل بالا (استایل هماهنگ با باکس ۳) */}
      

        {/* سرچ */}
        <div className="w-full flex justify-start mb-6">
          <div className="w-full max-w-[560px]">
            <MainInput2
              label={"جستجو"}
              holder="جستجو بر اساس نام و نام خانوادگی متقاضی، کدملی و نام کاریابی و ..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
        </div>

        {/* فیلترها + تاریخ‌ها */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            <div className="w-[180px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                listBoxHolder="نوع کاریابی"
                onChange={setSelectedJobType}
              />
            </div>

            <div className="w-[180px]">
              <MainInput2
                label="نوع مجوز"
                listBox
                listItems={licenseTypeOptions}
                listBoxHolder="نوع مجوز"
                onChange={setSelectedLicenseType}
              />
            </div>

            <div className="w-[180px]">
              <MainInput2
                label="از تاریخ"
                date
                value={fromDate}
                onChange={setFromDate}
              />
            </div>

            <div className="w-[180px]">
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

export default DetailBox4;
