// src/components/Boxes/Box6.jsx
import React, { useState, useEffect, useCallback } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../../components";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../../commons/axiosReq";

const referralTypeOptions = [
  { id: -1, name: "همه معرفی‌نامه‌ها" },
  { id: 1, name: "معرفی‌نامه اداره کار" },
  { id: 2, name: "معرفی‌نامه دانشگاه" },
  { id: 3, name: "معرفی‌نامه سایر دستگاه‌ها" },
];

const tableColumns = [
  { name: "row", title: "ردیف" },
  { name: "province", title: "استان" },
  { name: "authorityName", title: "معرفی‌نامه" },
  { name: "authorityPosition", title: "تعداد" },
];

const Box6 = ({ provinceKey, provinceName }) => {
  const [selectedReferralType, setSelectedReferralType] = useState(null);
  const [referralTypes, setReferralTypes] = useState([]);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(12);

  const [loading, setLoading] = useState(false);

  /* ----------------------- Load Data ----------------------- */
  const loadData = useCallback(async () => {
    if (!provinceKey) return;

    try {
      setLoading(true);

      const url =
        "setad/GetKaryabiByMoarefi" +
        "?ostanCode=" + provinceKey +
        "&moarefiId=" + (selectedReferralType?.id ?? -1) +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: (page - 1) * row + index + 1,
        province: item.ostanName,
        authorityName: item.moarefiTitle,
        authorityPosition: item.count?.toLocaleString(),
      }));

      setRows(mapped);
      setCount(total);
      const moa = await axiosReq("baseInfo/GetMoarefies", "get");
      const moaData = moa?.data?.data || [];
      var mo=[];
      console.log(88)
      console.log(moaData)
      moaData.map(x=>{
        mo.push({id:x.idMoarefi,name:x.title})
      })
setReferralTypes(mo)
    } catch (err) {
      console.log("❌ Box6 API Error", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  }, [provinceKey, selectedReferralType, page, row]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  /* -------------------- Download Excel --------------------- */
  const handleDownloadExcel = () => {
    const url =
      "/api/Reports/ExportKaryabiByMoarefiExcel" +
      "?ostanCode=" + provinceKey +
      "&moarefiId=" + (selectedReferralType?.id ?? -1);

    window.open(url, "_blank");
  };

  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <p className="font-IRANYekanBold text-[15px] mb-6">
          کاریابی‌ها به تفکیک معرفی‌نامه - استان {provinceName}
        </p>

        {/* Filters */}
        <div className="w-full flex flex-wrap justify-between gap-4 mb-6">

          <div className="flex flex-wrap gap-4">
            <div className="w-[250px]">
              <MainInput2
                label="نوع معرفی‌نامه"
                listBox
                listItems={referralTypes}
                listBoxHolder="انتخاب کنید"
                onChange={(v) => {
                  setSelectedReferralType(v);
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

export default Box6;
