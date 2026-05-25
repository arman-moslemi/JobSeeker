// src/components/Boxes/Box7.jsx
import React, { useState, useEffect, useMemo } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../ExcelExportModal";
import { apiUrl } from "../../../commons/inFormTypes";

const DetailBox7 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);

  // =========================
  // API Call
  // =========================
  const loadData = async () => {
    try {
      setLoading(true);
      const url =
        "setad/GetSurveyReport" +
        "?pageNumber=" + page +
        "&pageSize=" + row +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "");

      const res = await axiosReq(url, "get");

      // توجه: ساختار ریسپانس رو طبق خروجی PagedResult مپ می‌کنیم
      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mappedData = apiData.map((item, index) => ({
        row: (page - 1) * row + index + 1,
        motaghazi: item.motaghasiFullName || "-",
        motOstan: item.motOstan || "-",
        user: item.userFullName || "-",
        date: item.dateJalali || "-",
        // نمایش نمرات سوالات به صورت خلاصه یا تکی
        scores: (
          <div className="flex gap-1 text-[11px] justify-center">
            <span className="bg-blue-100 px-1 rounded">Q1:{item.q1}</span>
            <span className="bg-blue-100 px-1 rounded">Q2:{item.q2}</span>
            <span className="bg-blue-100 px-1 rounded">Q3:{item.q3}</span>
          </div>
        ),
        pScores: (
          <div className="flex gap-1 text-[11px] justify-center">
            <span className="bg-green-100 px-1 rounded">P1:{item.p1}</span>
            <span className="bg-green-100 px-1 rounded">P2:{item.p2}</span>
          </div>
        )
      }));

      setRows(mappedData);
      setCount(total);
    } catch (e) {
      console.error("Error loading survey report:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, row, fromDate, toDate, provinceKey]);

  // =========================
  // Columns Definition
  // =========================
  const columns = [
    { name: "row", title: "ردیف" },
    { name: "motaghazi", title: "نام متقاضی / کاریابی" },
    { name: "motOstan", title: "استان متقاضی" },
    { name: "user", title: "تکمیل‌کننده (کاربر)" },
    { name: "date", title: "تاریخ ثبت" },
    { name: "scores", title: "امتیازات کیفی (Q)" },
    { name: "pScores", title: "امتیازات فرآیندی (P)" },
  ];

  const handleDownloadExcel = () => {
    // کد دانلود اکسل
  };
  const exportUrl = useMemo(() => {
    return (
      apiUrl + "setad/GetSurveyReport" +
      "?ostanCode=" + provinceKey +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + page +
      "&pageSize=" + 100000
    );
  }, [
    provinceKey,
    fromDate,
    toDate,
    page,
    row,
  ]);
  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-4">

        {/* Filters */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            <div className="w-[160px]">
              <MainInput2 label="از تاریخ" date value={fromDate} onChange={setFromDate} />
            </div>
            <div className="w-[160px]">
              <MainInput2 label="تا تاریخ" date value={toDate} onChange={setToDate} />
            </div>
          </div>
          <div className="w-[200px]">
            <MainButton label="خروجی اکسل" icon={<Analysis />}
              onClick={() => setExcelOpen(true)} />

          </div>
        </div>

        {/* Table Title */}
        <p className="font-IRANYekanBold text-[15px] mb-3">
          گزارش نظرسنجی‌های ثبت شده - استان {provinceName}
        </p>

        {/* Table */}
        <MainTable2
          data={rows}
          columns={columns}
          loading={loading}
          count={count}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
        />
      </div>

      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={columns}
              fileName="گزارش نظرسنجی کاربران و ادارات کل.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((x, idx) => ({
                  row: idx + 1,
                  id: x.row ?? idx,
                  motaghazi: x.motaghasiFullName,
                  motOstan: x.motOstan,
                  user: x.userFullName,
                  date: x.dateJalali,
                  scores: `Q1:${x.q1 || 0} | Q2:${x.q2 || 0} | Q3:${x.q3 || 0}`,
                  pScores: `P1:${x.p1 || 0} | P2:${x.p2 || 0}`

                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox7;
