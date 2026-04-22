import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// دیتای تستی
const mockUniqueIdApplicantsByProvince = {
  tehran: { sent: 5, notAns: 1 ,ans:5 },
  isfahan: { sent: 2, notAns :5 ,ans:12 },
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
    name: "sentCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کل درخواست‌ها</p>
      </div>
    ),
  },
  {
    name: "notAns",
    title: (
      <div className="w-full flex justify-center">
        <p>اعلام نظر نشده</p>
      </div>
    ),
  },
  {
    name: "ans",
    title: (
      <div className="w-full flex justify-center">
        <p>اعلام نظر شده</p>
      </div>
    ),
  },
];

const Box10 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const stats = mockUniqueIdApplicantsByProvince[provinceKey] || {
    sent: 0,
    rejected: 0,
  };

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
      sentCount: (
        <div className="w-full flex justify-center">
          <p>{stats.sent}</p>
        </div>
      ),
      notAns: (
        <div className="w-full flex justify-center">
          <p>{stats.notAns}</p>
        </div>
      ),
      ans: (
        <div className="w-full flex justify-center">
          <p>{stats.ans}</p>
        </div>
      ),
    },
  ];

  const handleDownloadExcel = () => {
    console.log("BOX 10 / Unique ID Applicants Excel", {
      provinceKey,
      provinceName,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      {/* فیلتر بالا مطابق اسکرین‌شات راست: فقط بازه تاریخ */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-4 justify-start">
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

      {/* جدول درخواست‌های شناسه یکتا */}
      <MainTable2 data={data} columns={columns} />
    </div>
  );
};

export default Box10;
