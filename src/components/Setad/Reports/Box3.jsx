// src/components/BoxReports/Box3.jsx

import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const tableColumns = [
  { name: "row", title: "ردیف" },
  { name: "province", title: "استان" },
  { name: "foreignTotal", title: "تعداد کل خارجی" },
  { name: "physicalCount", title: "تعداد فیزیکی" },
  { name: "electronicCount", title: "تعداد الکترونیکی" },
  { name: "seaCount", title: "تعداد دریایی" },
  { name: "internalTotal", title: "تعداد کل داخلی" },
  { name: "grandTotal", title: "جمع کل" },
];
const jobTypeOptions = [
  { id: 1, name: "کل کاریابی ها" },
  { id: 2, name: "کاریابی های ثبت شده در سامانه قدیمی" },
  { id: 3, name: "کاریابی های ثبت شده در سامانه جدید" },
  { id: 4, name: "کاریابی های قدیمی ارسالی از g4b" },
];
const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
  //   { id: 3, name: "اصلاح" },
  // { id: 4, name: "توسعه" }, 
  //  { id: 5, name: "بهسازی" },
  // { id: 6, name: "انتقال" },
  // { id: 8, name: "تعلیق" },
  // { id: 9, name: "ابطال" },
  // { id: 10, name: "لغو" },
];
const Box3 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* ------------------- Load Data ------------------- */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiRequestReport" +
        "?ostCode=" + provinceKey +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&dbType=" + +(selectedJobType?.id ?? -1) +     // مثل Box2 مقدار ثابت می‌گذاریم
        "&requestType=" + (selectedLicenseType?.id ?? -1) + // مقدار پیش‌فرض گزارش کلی
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => {
        const foreignTotal = item.cntK || 0;
        const internalTotal = (item.cntD || 0) + (item.cntE || 0) + (item.cntDa || 0);
        const grandTotal = foreignTotal + internalTotal;

        return {
          row: (page - 1) * row + index + 1,
          province: item.name,
          foreignTotal: foreignTotal.toLocaleString(),
          physicalCount: item.cntD?.toLocaleString(),
          electronicCount: item.cntE?.toLocaleString(),
          seaCount: item.cntDa?.toLocaleString(),
          internalTotal: internalTotal.toLocaleString(),
          grandTotal: grandTotal.toLocaleString(),
        };
      });

      setRows(mapped);
      setCount(total);
    } catch (error) {
      console.log("❌ Box3 RequestReport Error:", error);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
   }, [
    provinceKey,
    fromDate,
    toDate,
    selectedJobType,
    selectedLicenseType,
    page,
    row,
  ]);


  useEffect(() => {
    loadData();
  }, [loadData]);
  /* ------------------- Download Excel ------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiRequestExcel" +
      "?ostCode=" + provinceKey +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&dbType=1" +
      "&requestType=-1";

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <p className="font-IRANYekanBold mb-6 text-lg">
          مجوزهای صادره به تفکیک نوع کاریابی - استان {provinceName}
        </p>

        {/* FILTERS */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[300px]">

              <MainInput2
                label="نوع گزارش"
                listBox
                listItems={jobTypeOptions}
                onChange={(v) => { setSelectedJobType(v); setPage(1); }}
              />
            </div>
            <div className="w-[200px]">
              <MainInput2
                label="نوع درخواست"
                listBox
                listItems={licenseTypeOptions}
                listBoxHolder="..."
                onChange={(v) => {console.log(v); setSelectedLicenseType(v); setPage(1); }}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="از تاریخ"
                date
                value={fromDate}
                onChange={(v) => { setFromDate(v); setPage(1); }}
              />
            </div>

            <div className="w-[160px]">
              <MainInput2
                label="تا تاریخ"
                date
                value={toDate}
                onChange={(v) => { setToDate(v); setPage(1); }}
              />
            </div>
          </div>

          {/* <div className="w-[220px]">
            <MainButton
              label="دانلود خروجی اکسل"
              icon={<Analysis />}
             
             
              onClick={handleDownloadExcel}
            />
          </div> */}
        </div>

        {/* TABLE */}
        <MainTable2
          data={rows}
          columns={tableColumns}
          count={count}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          loading={loading}
        />

      </div>
    </div>
  );
};

export default Box3;
