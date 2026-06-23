import React, { useEffect, useState, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const months = [
  "فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور",
  "مهر","آبان","آذر","دی","بهمن","اسفند",
];

const reportTypeOptions = [
  { id: 1, name: "فقط صدور" },
  { id: 2, name: "فقط تمدید" },
  { id: 3, name: "صدور و تمدید" },
  { id: 4, name: "همه وضعیت‌ها" },
];

const tableColumns = [
  { name: "month", title: "ماه" },

  { name: "issuePhysical", title: "صدور - فیزیکی" },
  { name: "issueElectronic", title: "صدور - الکترونیکی" },
  { name: "issueSea", title: "صدور - دریایی" },
  { name: "issueForeign", title: "صدور - خارجی" },

  { name: "extendPhysical", title: "تمدید - فیزیکی" },
  { name: "extendElectronic", title: "تمدید - الکترونیکی" },
  { name: "extendSea", title: "تمدید - دریایی" },
  { name: "extendForeign", title: "تمدید - خارجی" },

  { name: "suspendPhysical", title: "تعلیق - فیزیکی" },
  { name: "suspendElectronic", title: "تعلیق - الکترونیکی" },
  { name: "suspendSea", title: "تعلیق - دریایی" },
  { name: "suspendForeign", title: "تعلیق - خارجی" },

  { name: "cancelPhysical", title: "ابطال - فیزیکی" },
  { name: "cancelElectronic", title: "ابطال - الکترونیکی" },
  { name: "cancelSea", title: "ابطال - دریایی" },
  { name: "cancelForeign", title: "ابطال - خارجی" },
];

const Box2 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [reportType, setReportType] = useState(null);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [loading, setLoading] = useState(false);

  /* --------------------- Load Data ------------------------ */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiOstanReport" +
        "?ostanCode=" + provinceKey +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&reportType=" + (reportType?.id || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item) => ({
        month: months[parseInt(item.month) - 1] || "-",

        issuePhysical: item.newSodor_DH,
        issueElectronic: item.newSodor_ELE,
        issueSea: item.newSodor_DR,
        issueForeign: item.newSodor_KH,

        extendPhysical: item.newTamdid_DH,
        extendElectronic: item.newTamdid_ELE,
        extendSea: item.newTamdid_DR,
        extendForeign: item.newTamdid_KH,

        suspendPhysical: item.newTaliq_DH,
        suspendElectronic: item.newTaliq_ELE,
        suspendSea: item.newTaliq_DR,
        suspendForeign: item.newTaliq_KH,

        cancelPhysical: item.newEbtal_DH,
        cancelElectronic: item.newEbtal_ELE,
        cancelSea: item.newEbtal_DR,
        cancelForeign: item.newEbtal_KH,
      }));

      setRows(mapped);
      setCount(total);
    } catch (err) {
      console.log("❌ Ostan Report Error:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, fromDate, toDate, reportType, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ------------------ Download Excel ------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiOstanExcel" +
      "?ostanCode=" + provinceKey +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&reportType=" + (reportType?.id || "");

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <p className="font-IRANYekanBold mb-6 text-lg">
          اطلاعات آماری استان {provinceName}
        </p>

        {/* FILTERS */}
        <div className="w-full flex flex-wrap justify-between gap-4 mb-6">

          <div className="flex gap-3 flex-wrap">

            <div className="w-[180px]">
              <MainInput2
                label="نوع گزارش"
                listBox
                listItems={reportTypeOptions}
                onChange={(v) => { setReportType(v); setPage(1); }}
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

export default Box2;
