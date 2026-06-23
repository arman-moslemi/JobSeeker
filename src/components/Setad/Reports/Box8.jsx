// src/components/Boxes/Box8.jsx
import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const reportTypeOptions = [
  { id: 1, name: "گزارش استانی" },
  { id: 2, name: "گزارش کشوری" },
];

const columns = [
  { name: "row", title: "ردیف" },
  { name: "province", title: "استان" },
  { name: "maleCount", title: "کاریابی مرد" },
  { name: "femaleCount", title: "کاریابی زن" },
  { name: "total", title: "جمع کل" },
];

const Box8 = ({ provinceKey, provinceName }) => {
  const [reportType, setReportType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* ----------------------------- Load Data ----------------------------- */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiStats" +
        "?ostanCode=" + provinceKey +
        "&startDate=" + (fromDate ?? "") +
        "&endDate=" + (toDate ?? "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: (page - 1) * row + index + 1,
        province: item.ostanName,
        maleCount: item.maleCount?.toLocaleString(),
        femaleCount: item.femaleCount?.toLocaleString(),
        total: (item.maleCount + item.femaleCount)?.toLocaleString(),
      }));

      setRows(mapped);
      setCount(total);

    } catch (e) {
      console.log("❌ Box8 API Error:", e);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, fromDate, toDate, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ------------------------- Download Excel ------------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiStatsExcel" +
      "?ostanCode=" + provinceKey +
      "&startDate=" + (fromDate ?? "") +
      "&endDate=" + (toDate ?? "");

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      {/* Filters */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">

        <div className="flex flex-wrap gap-4 justify-start">

          {/* <div className="w-[220px]">
            <MainInput2
              label="نوع گزارش"
              listBox
              listItems={reportTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={(v) => {
                setReportType(v);
              }}
            />
          </div> */}

          <div className="w-[160px]">
            <MainInput2
              label="از تاریخ"
              date
              value={fromDate}
              onChange={(v) => {
                setFromDate(v);
                setPage(1);
              }}
            />
          </div>

          <div className="w-[160px]">
            <MainInput2
              label="تا تاریخ"
              date
              value={toDate}
              onChange={(v) => {
                setToDate(v);
                setPage(1);
              }}
            />
          </div>

        </div>

        {/* <div className="w-[200px]">
          <MainButton
            label="دانلود اکسل"
            icon={<Analysis />}
            onClick={handleDownloadExcel}
          />
        </div> */}

      </div>

      <MainTable2
        data={rows}
        columns={columns}
        count={count}
        page={page}
        setPage={setPage}
        row={row}
        setRow={setRow}
        loading={loading}
      />
    </div>
  );
};

export default Box8;
