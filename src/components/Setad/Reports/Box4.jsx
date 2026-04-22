// مثلا: src/components/BoxReports/Box4.jsx

import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

// آپشن‌های تستی
const reportTypeOptions = [
  { id: 1, name: "همه گزارش‌ها" },
  { id: 2, name: "گزارش صدور" },
  { id: 3, name: "گزارش تمدید" },
  { id: 4, name: "گزارش ابطال / تعلیق" },
];

const requestTypeOptions = [
  { id: 1, name: "همه درخواست‌ها" },
  { id: 2, name: "درخواست جدید" },
  { id: 3, name: "درخواست تمدید" },
  { id: 4, name: "درخواست ابطال / تعلیق" },
];

// ستون‌های جدول مطابق عکس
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
    name: "internalReal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی داخلی حقیقی</p>
      </div>
    ),
  },
  {
    name: "internalLegal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی داخلی حقوقی</p>
      </div>
    ),
  },
  {
    name: "internalTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>کل داخل</p>
      </div>
    ),
  },
  {
    name: "foreignReal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی خارجی حقیقی</p>
      </div>
    ),
  },
  {
    name: "foreignLegal",
    title: (
      <div className="w-full flex justify-center">
        <p>تعداد کاریابی خارجی حقوقی</p>
      </div>
    ),
  },
  {
    name: "foreignTotal",
    title: (
      <div className="w-full flex justify-center">
        <p>کل خارجی</p>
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

// دیتای تستی – فقط برای استان انتخاب‌شده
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
      internalReal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      internalLegal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      internalTotal: (
        <div className="w-full flex justify-center">
          <p>2</p>
        </div>
      ),
      foreignReal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      foreignLegal: (
        <div className="w-full flex justify-center">
          <p>1</p>
        </div>
      ),
      foreignTotal: (
        <div className="w-full flex justify-center">
          <p>2</p>
        </div>
      ),
      grandTotal: (
        <div className="w-full flex justify-center">
          <p>4</p>
        </div>
      ),
    },
  ];
};

const Box4 = ({ provinceKey, provinceName }) => {
  const [selectedReportType, setSelectedReportType] = useState(null);
  const [selectedRequestType, setSelectedRequestType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const tableData = buildMockTableData(provinceName);

  const handleDownloadExcel = () => {
    console.log("Download Excel (Box4) with filters:", {
      provinceKey,
      provinceName,
      reportType: selectedReportType,
      requestType: selectedRequestType,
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
            مجوزهای صادره به تفکیک نوع شخص - استان {provinceName || "-"}
          </p>
        </div>

        {/* فیلترها + دکمه اکسل */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          {/* فیلترها (راست) */}
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[200px]">
              <MainInput2
                label="نوع گزارش"
                listBox
                listItems={reportTypeOptions}
                listBoxHolder="انتخاب کنید"
                onChange={setSelectedReportType}
              />
            </div>

            <div className="w-[200px]">
              <MainInput2
                label="نوع درخواست"
                listBox
                listItems={requestTypeOptions}
                listBoxHolder="انتخاب کنید"
                onChange={setSelectedRequestType}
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

          {/* دکمه خروجی اکسل (چپ) */}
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

export default Box4;
