import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from "react-loading-indicators";

const tableColumns = [
  { name: "row", title: "ردیف" },
  { name: "province", title: "استان" },
  { name: "issueNewSystem", title: "سامانه جدید (صدور)" },
  { name: "issueOldSystem", title: "مجوز قدیمی (صدور)" },
  { name: "issueTotal", title: "جمع (صدور)" },
  { name: "extendNewSystem", title: "سامانه جدید (تمدید)" },
  { name: "extendOldSystem", title: "مجوز قدیمی (تمدید)" },
  { name: "extendTotal", title: "جمع (تمدید)" },
];

const Box1 = ({ provinceKey, provinceName }) => {
  const [fromDate, setFromDate] = useState(null);
   const [toDate, setToDate] = useState(null);
 
   const [reportType, setReportType] = useState(null);
 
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
         "setad/GetKaryabiLicenseReport" +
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
        // row: (pageNumber - 1) * pageSize + index + 1,
        province: item.ostan,
        issueNewSystem: item.newSodor?.toLocaleString(),
        issueOldSystem: item.oldSodor?.toLocaleString(),
        issueTotal: (item.newSodor + item.oldSodor)?.toLocaleString(),
        extendNewSystem: item.newTamdid?.toLocaleString(),
        extendOldSystem: item.oldTamdid?.toLocaleString(),
        extendTotal: (item.newTamdid + item.oldTamdid)?.toLocaleString(),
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

  const handleDownloadExcel = () => {
    window.open(
      `/api/Reports/ExportKaryabiLicenseExcel?startDate=${fromDate}&endDate=${toDate}`
    );
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[32px] pb-[40px]">

        {/* فیلترها - مشابه Box2 */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">

          <div className="flex flex-wrap gap-4 justify-start">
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

          {/* <div className="w-[200px]">
            <MainButton
              label="دانلود اکسل"
              icon={<Analysis />}
              onClick={handleDownloadExcel}
              disabled={loading}
            />
          </div> */}
        </div>

        {/* جدول */}
        
            {/* {loading ? (
            <div className="w-full flex justify-center">
              <OrbitProgress
                variant="dotted"
                color="#33658A"
                size="medium"
                text=""
                textColor=""
              />
            </div>
          ) : ( */}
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
          {/* )} */}

      </div>
    </div>
  );
};

export default Box1;
