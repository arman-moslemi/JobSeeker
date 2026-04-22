import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// گزینه‌های نوع گزارش (صرفاً تستی)
const reportTypeOptions = [
  { id: 1, name: "گزارش استانی" },
  { id: 2, name: "گزارش کشوری" },
];

// دیتا‌ی تستی برای تفکیک جنسیت بر اساس استان
const mockGenderStatsByProvince = {
  tehran: { male: 15, female: 7 },
  isfahan: { male: 9, female: 5 },
  mazandaran: { male: 6, female: 4 },
};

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
    name: "maleCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی‌های مرد</p>
      </div>
    ),
  },
  {
    name: "femaleCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی‌های زن</p>
      </div>
    ),
  },
  {
    name: "total",
    title: (
      <div className="w-full flex justify-center">
        <p>جمع کل</p>
      </div>
    ),
  },
];

const Box8 = ({ provinceKey, provinceName }) => {
  const [reportType, setReportType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const stats = mockGenderStatsByProvince[provinceKey] || {
    male: 0,
    female: 0,
  };
  const total = stats.male + stats.female;

  const data = [
    {
      row: (
        <div className="w-full flex justify-start">
          <p>1</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p>{provinceName}</p>
        </div>
      ),
      maleCount: (
        <div className="w-full flex justify-center">
          <p>{stats.male}</p>
        </div>
      ),
      femaleCount: (
        <div className="w-full flex justify-center">
          <p>{stats.female}</p>
        </div>
      ),
      total: (
        <div className="w-full flex justify-center">
          <p>{total}</p>
        </div>
      ),
    },
  ];

  const handleDownloadExcel = () => {
    console.log("BOX 8 / Gender Stats Excel", {
      provinceKey,
      provinceName,
      reportType,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      {/* فیلترها */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-4 justify-start">
          <div className="w-[220px]">
            <MainInput2
              label="نوع گزارش"
              listBox
              listItems={reportTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={setReportType}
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

        <div className="w-[200px]">
          <MainButton
            label="دانلود اکسل"
            icon={<Analysis />}
            onClick={handleDownloadExcel}
          />
        </div>
      </div>

      {/* جدول */}
      <MainTable2 data={data} columns={columns} />
    </div>
  );
};

export default Box8;
