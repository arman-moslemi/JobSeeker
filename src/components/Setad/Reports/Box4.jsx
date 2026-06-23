// src/components/BoxReports/Box4.jsx

import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const reportTypeOptions = [
  { id: 1, name: "همه گزارش‌ها" },        // dbType = 1
  { id: 3, name: "داخلی‌ها" },            // dbType = 3
  { id: 4, name: "خارجی‌ها" },            // dbType = 4
];

const requestTypeOptions = [
  { id: -1, name: "همه درخواست‌ها" },
  { id: 1, name: "درخواست جدید" },
  { id: 2, name: "درخواست تمدید" },
  { id: 3, name: "درخواست ابطال / تعلیق" },
];

const tableColumns = [
  { name: "row", title: "ردیف" },
  { name: "province", title: "استان" },

  { name: "internalReal", title: "داخلی حقیقی" },
  { name: "internalLegal", title: "داخلی حقوقی" },
  { name: "internalTotal", title: "کل داخلی" },

  { name: "foreignReal", title: "خارجی حقیقی" },
  { name: "foreignLegal", title: "خارجی حقوقی" },
  { name: "foreignTotal", title: "کل خارجی" },

  { name: "grandTotal", title: "جمع کل" },
];

const Box4 = ({ provinceKey, provinceName }) => {
  const [selectedReportType, setSelectedReportType] = useState(null); // dbType
  const [selectedRequestType, setSelectedRequestType] = useState(null); // requestType

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* --------------------- Load Data ------------------------ */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiPersonTypeReport" +
        "?ostCode=" + provinceKey +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&dbType=" + (selectedReportType?.id || 1) +
        "&requestType=" + (selectedRequestType?.id ?? -1) +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      // mapping DTO from backend
      const mapped = apiData.map((item, index) => {
        return {
          row: (page - 1) * row + index + 1,
          province: item.ostanName,

          internalReal: item.cntHagDa?.toLocaleString(),
          internalLegal: item.cntHogDa?.toLocaleString(),
          internalTotal: item.daAll?.toLocaleString(),

          foreignReal: item.cntHagKh?.toLocaleString(),
          foreignLegal: item.cntHogKh?.toLocaleString(),
          foreignTotal: item.khAll?.toLocaleString(),

          grandTotal: item.total?.toLocaleString(),
        };
      });

      setRows(mapped);
      setCount(total);

    } catch (err) {
      console.log("❌ Box4 API Error:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }

  }, [
    provinceKey,
    fromDate,
    toDate,
    selectedReportType,
    selectedRequestType,
    page,
    row,
  ]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ------------------ Download Excel ------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiPersonTypeExcel" +
      "?ostCode=" + provinceKey +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&dbType=" + (selectedReportType?.id || 1) +
      "&requestType=" + (selectedRequestType?.id ?? -1);

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <p className="font-IRANYekanBold mb-6 text-lg">
          مجوزهای صادره به تفکیک نوع شخصیت - استان {provinceName}
        </p>

        {/* FILTERS */}
        <div className="w-full flex flex-wrap justify-between gap-4 mb-6">

          <div className="flex gap-3 flex-wrap">

            <div className="w-[200px]">
              <MainInput2
                label="نوع گزارش"
                listBox
                listItems={reportTypeOptions}
                onChange={(v) => { setSelectedReportType(v); setPage(1); }}
              />
            </div>

            <div className="w-[200px]">
              <MainInput2
                label="نوع درخواست"
                listBox
                listItems={requestTypeOptions}
                onChange={(v) => { setSelectedRequestType(v); setPage(1); }}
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

export default Box4;
