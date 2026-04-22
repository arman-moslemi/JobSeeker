// src/components/BoxReports/Box3.jsx (مسیر دلخواه خودت)

import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

/** ستون‌های جدول مطابق اسکرین‌شات */
const tableColumns = [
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
    name: "foreignTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کل خارجی</p>
      </div>
    ),
  },
  {
    name: "physicalCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد فیزیکی</p>
      </div>
    ),
  },
  {
    name: "electronicCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد الکترونیکی</p>
      </div>
    ),
  },
  {
    name: "seaCount",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد دریایی</p>
      </div>
    ),
  },
  {
    name: "internalTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کل داخلی</p>
      </div>
    ),
  },
  {
    name: "grandTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>جمع کل</p>
      </div>
    ),
  },
];

/** دیتای تستی بر اساس نام استان انتخاب‌شده */
const buildMockTableData = (provinceName) => {
  const name = provinceName || "-";

  return [
    {
      row: (
        <div className="w-full flex justify-start">
          <p>1</p>
        </div>
      ),
      province: (
        <div className="w-full flex justify-start">
          <p>{name}</p>
        </div>
      ),
      foreignTotal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      physicalCount: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      electronicCount: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      seaCount: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      internalTotal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      grandTotal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
    },
  ];
};

const Box3 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const tableData = buildMockTableData(provinceName);

  const handleDownloadExcel = () => {
    console.log("Download Excel (Box3) with filters:", {
      provinceKey,
      provinceName,
      fromDate,
      toDate,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[32px] pb-[40px]">
        {/* تیتر */}
        <div className="w-full mb-6 px-[4px]">
          <p className="font-IRANYekanBold text-[16px]">
            مجوزهای صادره به تفکیک نوع کاریابی - استان {provinceName || "-"}
          </p>
        </div>

        {/* فیلترها + دکمه اکسل (مثل عکس: راست تاریخ‌ها، چپ دکمه) */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          {/* فِیلترها */}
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

          {/* دکمه دانلود اکسل */}
          <div className="w-[200px]">
            <MainButton
              label="دانلود اکسل"
              icon={<Analysis />}
              onClick={handleDownloadExcel}
            />
          </div>
        </div>

        {/* جدول */}
        <MainTable2 data={tableData} columns={tableColumns} />
      </div>
    </div>
  );
};

export default Box3;
