import React, { useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";

const months = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];


const yearsOptions = [
  { id: 1, name: "1400" },
  { id: 2, name: "1401" },
  { id: 3, name: "1402" },
  { id: 4, name: "1403" },
];


const monthOptions = months.map((m, idx) => ({ id: idx + 1, name: m }));

const reportTypeOptions = [
  { id: 1, name: "فقط صدور" },
  { id: 2, name: "فقط تمدید" },
  { id: 3, name: "صدور و تمدید" },
  { id: 4, name: "همه وضعیت‌ها" },
];

/* ---------- ستون های جدول مثل قبل ---------- */
const tableColumns = [
  {
    name: "month",
    title: (
      <div className="w-full flex justify-start">
        <p>ماه</p>
      </div>
    ),
  },
  // صدور
  {
    name: "issuePhysical",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>صدور</p>
        <p className="text-[11px] mt-1">فیزیکی</p>
      </div>
    ),
  },
  {
    name: "issueElectronic",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>صدور</p>
        <p className="text-[11px] mt-1">الکترونیکی</p>
      </div>
    ),
  },
  {
    name: "issueSea",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>صدور</p>
        <p className="text-[11px] mt-1">دریایی</p>
      </div>
    ),
  },
  {
    name: "issueForeign",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>صدور</p>
        <p className="text-[11px] mt-1">خارجی</p>
      </div>
    ),
  },

  {
    name: "extendPhysical",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تمدید</p>
        <p className="text-[11px] mt-1">فیزیکی</p>
      </div>
    ),
  },
  {
    name: "extendElectronic",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تمدید</p>
        <p className="text-[11px] mt-1">الکترونیکی</p>
      </div>
    ),
  },
  {
    name: "extendSea",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تمدید</p>
        <p className="text-[11px] mt-1">دریایی</p>
      </div>
    ),
  },
  {
    name: "extendForeign",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تمدید</p>
        <p className="text-[11px] mt-1">خارجی</p>
      </div>
    ),
  },

  {
    name: "suspendPhysical",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تعلیق</p>
        <p className="text-[11px] mt-1">فیزیکی</p>
      </div>
    ),
  },
  {
    name: "suspendElectronic",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تعلیق</p>
        <p className="text-[11px] mt-1">الکترونیکی</p>
      </div>
    ),
  },
  {
    name: "suspendSea",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تعلیق</p>
        <p className="text-[11px] mt-1">دریایی</p>
      </div>
    ),
  },
  {
    name: "suspendForeign",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>تعلیق</p>
        <p className="text-[11px] mt-1">خارجی</p>
      </div>
    ),
  },

  {
    name: "cancelPhysical",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>ابطال</p>
        <p className="text-[11px] mt-1">فیزیکی</p>
      </div>
    ),
  },
  {
    name: "cancelElectronic",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>ابطال</p>
        <p className="text-[11px] mt-1">الکترونیکی</p>
      </div>
    ),
  },
  {
    name: "cancelSea",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>ابطال</p>
        <p className="text-[11px] mt-1">دریایی</p>
      </div>
    ),
  },
  {
    name: "cancelForeign",
    title: (
      <div className="w-full flex flex-col items-center">
        <p>ابطال</p>
        <p className="text-[11px] mt-1">خارجی</p>
      </div>
    ),
  },
];


const buildMockTableData = () =>
  months.map((monthName) => ({
    month: (
      <div className="w-full flex justify-start">
        <p>{monthName}</p>
      </div>
    ),
    issuePhysical: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    issueElectronic: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    issueSea: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    issueForeign: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    extendPhysical: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    extendElectronic: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    extendSea: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    extendForeign: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    suspendPhysical: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    suspendElectronic: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    suspendSea: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    suspendForeign: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    cancelPhysical: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    cancelElectronic: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    cancelSea: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
    cancelForeign: (
      <div className="w-full flex justify-center">
        <p>1</p>
      </div>
    ),
  }));

const Box2 = ({ provinceKey, provinceName }) => {
  const [selectedYear, setSelectedYear] = useState(null);
  const [fromMonth, setFromMonth] = useState(null);
  const [toMonth, setToMonth] = useState(null);
  const [reportType, setReportType] = useState(null);

  const tableData = buildMockTableData();

  const handleDownloadExcel = () => {
    console.log("Download Excel (Box2) with filters:", {
      provinceKey,
      provinceName,
      year: selectedYear,
      fromMonth,
      toMonth,
      reportType,
    });
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[32px] pb-[40px]">
      
    <p className="font-IRANYekanBold mb-4">
        اطلاعات آماری استان {provinceName}
    </p>
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[160px]">
              <MainInput2
                label="انتخاب سال"
                listBox
                listItems={yearsOptions}
                listBoxHolder="انتخاب سال"
                onChange={setSelectedYear}
              />
            </div>

            <div className="w-[140px]">
              <MainInput2
                label="از ماه"
                listBox
                listItems={monthOptions}
                listBoxHolder="از ماه"
                onChange={setFromMonth}
              />
            </div>

            <div className="w-[140px]">
              <MainInput2
                label="تا ماه"
                listBox
                listItems={monthOptions}
                listBoxHolder="تا ماه"
                onChange={setToMonth}
              />
            </div>

            <div className="w-[180px]">
              <MainInput2
                label="نوع گزارش"
                listBox
                listItems={reportTypeOptions}
                listBoxHolder="نوع گزارش"
                onChange={setReportType}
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

        <MainTable2 data={tableData} columns={tableColumns} />
      </div>
    </div>
  );
};

export default Box2;
