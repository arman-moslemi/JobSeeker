// src/components/Boxes/Box7.jsx
import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const Box7 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* ---------------- Load Data ---------------- */
  const loadData = useCallback(async () => {
    try {
      setLoading(true);

      const url =
        "setad/GetSystemHandledRequests" +
        "?ostanCode=" + (provinceKey ?? "") +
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
        orgName: "سیستم / خودکار",     // از بک‌اند نام سازمان نداریم
        notReviewedMadarek: item.notReviewedMadarek,
        notReviewedGhabz: item.notReviewedGhabz,
        count: (item.notReviewedMadarek ?? 0) + (item.notReviewedGhabz ?? 0),
      }));

      setRows(mapped);
      setCount(total);
    } catch (err) {
      console.log("❌ Box7 API Error:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, fromDate, toDate, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ---------------- Excel Export ---------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportSystemHandledRequestsExcel" +
      "?ostanCode=" + (provinceKey ?? "") +
      "&startDate=" + (fromDate ?? "") +
      "&endDate=" + (toDate ?? "");

    window.open(url, "_blank");
  };

  /* ---------------- Table Columns ---------------- */
  const columns = [
    { name: "row", title: <div className="w-full flex justify-start"><p>ردیف</p></div> },
    { name: "province", title: <div className="w-full flex justify-start"><p>استان</p></div> },
    {
      name: "notReviewedMadarek",
      title: <div className="w-full flex justify-center"><p>مدارک بررسی نشده</p></div>,
    },
    {
      name: "notReviewedGhabz",
      title: <div className="w-full flex justify-center"><p>قبض بررسی نشده</p></div>,
    },
    {
      name: "count",
      title: <div className="w-full flex justify-center"><p>جمع کل</p></div>,
    },
  ];

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px]">

        {/* Filters */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex flex-wrap gap-4 justify-start">
            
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

        {/* Title */}
        <p className="font-IRANYekanBold text-[15px] mb-3">
          گزارش درخواست‌های رسیدگی نشده در سیستم - استان {provinceName}
        </p>

        {/* Table */}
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
    </div>
  );
};

export default Box7;
