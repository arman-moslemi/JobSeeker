// src/components/Boxes/Box9.jsx
import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

// نوع کاریابی
const jobTypeOptions = [
  { id: null, name: "همه انواع کاریابی" },
  { id: 1, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 2, name: "کاریابی خارجی" },
];

// نوع مجوز
const requestTypeOptions = [
  { id: null, name: "همه درخواست‌ها"},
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


// ستون‌ها (عنوان‌ها طبق متن شما)
const statusColumns = [
  { key: "k1", title: "ثبت نام" },
  { key: "k2", title: "در انتظار بررسی مدارک در اداره کل استان" },
  { key: "k3", title: "عدم تایید مدارک متقاضی / برگشت" },
  { key: "k4", title: "تایید مدارک متقاضی" },
  { key: "k5", title: "عدم تایید شرایط / عدم صدور مجوز" },
  { key: "k6", title: "در انتظار پرداخت قبض" },
  { key: "k7", title: "بارگذاری قبض / انتظار بررسی" },
  { key: "k8", title: "صدور مجوز" },
  { key: "k9", title: "ابطال مجوز" },
  { key: "k10", title: "عدم تایید خودکار سیستم" },
  { key: "k11", title: "عدم تایید هیئت استانی" },
  { key: "k12", title: "تایید استانی / انتظار حراست" },
  { key: "k13", title: "عدم تایید حراست" },
  { key: "k14", title: "انتظار تایید مکان" },
  { key: "k15", title: "بررسی هیئت مرکزی" },
  { key: "k16", title: "عدم تایید اعتراض مرکزی" },
  { key: "k17", title: "ابطال و رد درخواست" },
  { key: "k18", title: "تایید مدارک / انتظار هیئت استانی" },
];

const Box9 = ({ provinceKey, provinceName }) => {
  const [jobType, setJobType] = useState(null);
  const [requestType, setRequestType] = useState(null);
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* --------------------------- Load Data --------------------------- */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetRequestStatusReport" +
        "?ostanCode=" + provinceKey +
        "&startDate=" + (fromDate ?? "") +
        "&endDate=" + (toDate ?? "") +
        "&noeDarkhast=" + (requestType?.id ?? "") +
        "&noeKaryabi=" + (jobType?.id ?? "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, i) => ({
        row: (page - 1) * row + i + 1,
        province: item.ostanName,
        k1: item.sabtNam,
        k2: item.darEntezarBarrasiMadarek,
        k3: item.adamTaeedMadarek_Bargasht,
        k4: item.taeedMadarek,
        k5: item.adamTaeedSharayet,
        k6: item.taeedSharayet_EntezarGhabz,
        k7: item.uploadGhabz_EntezarBarrasi,
        k8: item.sodoorMojavez,
        k9: item.ebtalMojavez,
        k10: item.adamTaeedAutoSystem,
        k11: item.adamTaeedHeyatOstani,
        k12: item.taeedHeyatOstani_EntezarHerast,
        k13: item.adamTaeedHerast,
        k14: item.taeedSharayet_EntezarMakan,
        k15: item.barrasiHeyatMarkazi,
        k16: item.adamTaeedEterazHeyatMarkazi,
        k17: item.ebtalVaRadDarkhast,
        k18: item.taeedMadarek_EntezarHeyatOstani,
        total: item.total,
      }));

      setRows(mapped);
      setCount(total);

    } catch (e) {
      console.log("❌ Box9 API Error:", e);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [
    provinceKey,
    jobType,
    requestType,
    fromDate,
    toDate,
    page,
    row,
  ]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ---------------------- Download Excel ---------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportRequestStatusReportExcel" +
      "?ostanCode=" + provinceKey +
      "&startDate=" + (fromDate ?? "") +
      "&endDate=" + (toDate ?? "") +
      "&noeDarkhast=" + (requestType?.id ?? "") +
      "&noeKaryabi=" + (jobType?.id ?? "");

    window.open(url, "_blank");
  };

  /* --------------------------- Columns --------------------------- */
  const columns = [
    { name: "row", title: "ردیف" },
    { name: "province", title: "استان" },
    ...statusColumns.map(s => ({
      name: s.key,
      title: s.title,
    })),
    { name: "total", title: "جمع کل" },
  ];

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">

      {/* Filters */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">

        <div className="flex flex-wrap gap-4 justify-start">

          <div className="w-[200px]">
            <MainInput2
              label="نوع کاریابی"
              listBox
              listItems={jobTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={(v) => {
                setJobType(v);
                setPage(1);
              }}
            />
          </div>

          <div className="w-[200px]">
            <MainInput2
              label="نوع درخواست"
              listBox
              listItems={requestTypeOptions}
              listBoxHolder="انتخاب کنید"
              onChange={(v) => {
                setRequestType(v);
                setPage(1);
              }}
            />
          </div>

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

        <div className="w-[200px]">
          <MainButton
            label="دانلود خروجی اکسل"
            icon={<Analysis />}
            onClick={handleDownloadExcel}
          />
        </div>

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

export default Box9;
