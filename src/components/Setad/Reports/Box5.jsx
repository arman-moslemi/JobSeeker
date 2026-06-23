// src/components/Boxes/Box5.jsx
import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

/* گزینه‌های تخصص (از بک‌اند نداریم → فعلاً ثابت) */
const specialtyOptions = [
  { id: -1, name: "همه تخصص‌ها" },
  { id: 1, name: "فنی و مهندسی" },
  { id: 2, name: "پزشکی" },
  { id: 3, name: "مدیریت و بازرگانی" },
  { id: 4, name: "هنر و رسانه" },
];

const tableColumns = [
  { name: "row", title: "ردیف" },
  { name: "specialty", title: "تخصص" },
  { name: "count", title: "تعداد" },
];

const Box5 = ({ provinceKey, provinceName }) => {
  const [selectedSpecialty, setSelectedSpecialty] = useState(null);
  const [specialties, setSpecialties] = useState([]);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* ---------------------- Load Data ---------------------- */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiTakhasosReport" +
        "?ostanCode=" + provinceKey +
        "&takhasosId=" + (selectedSpecialty?.id ?? -1) +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: <div className="flex justify-center"> <p className="font-IRANYekanBold">{(page - 1) * row + index + 1}</p></div>,
        specialty: <div className="flex justify-center"> <p className="font-IRANYekanBold">{item.takhasosName}</p></div>,
        count: <div className="flex justify-center"> <p className="font-IRANYekanBold">{item.count?.toLocaleString()}</p></div>,
      }));

      setRows(mapped);
      setCount(total);
      const moa = await axiosReq("baseInfo/GetTakhasos", "get");
      const moaData = moa?.data?.data || [];
      var mo = [];
      console.log(88)
      console.log(moaData)
      mo.push({ id: null, name: "همه" })
      moaData.map(x => {
        mo.push({ id: x.id, name: x.takhasosName })
      })
      setSpecialties(mo)
    } catch (error) {
      console.log("❌ Box5 API Error:", error);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, selectedSpecialty, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* ---------------------- Download Excel ---------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiTakhasosExcel" +
      "?ostanCode=" + provinceKey +
      "&takhasosId=" + (selectedSpecialty?.id ?? -1);

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        {/* عنوان */}
        <p className="font-IRANYekanBold text-[16px] mb-6">
          کاریابی‌های تخصصی به تفکیک گرایش - استان {provinceName}
        </p>

        {/* فیلترها */}
        <div className="w-full flex flex-wrap justify-between gap-4 mb-6">

          <div className="flex gap-3 flex-wrap">
            <div className="w-[240px]">
              <MainInput2
                label="نوع تخصص"
                listBox
                listItems={specialties}
                listBoxHolder="انتخاب کنید"
                onChange={(v) => { setSelectedSpecialty(v); setPage(1); }}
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

        {/* جدول */}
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

export default Box5;
