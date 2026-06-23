// src/pages/Provincial/ProvincialReport.jsx
import React, { useMemo, useState, useEffect } from "react";
import { MainInput2, MainTable2, MainButton, MainModal } from "../../components";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import { axiosReq } from "../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import Info from '../../assets/icons/UserIcon/InfoTab';
import ExportExcel from "../../components/Setad/ExcelExportModal";


const tableColumns = [
  { name: "row", title: <div className="w-full flex justify-start"><p>ردیف</p></div> },
  { name: "fullName", title: <div className="w-full flex justify-start"><p>نام و نام خانوادگی</p></div> },
  { name: "trackingCode", title: <div className="w-full flex justify-center"><p>کد رهگیری</p></div> },
  { name: "nationalCode", title: <div className="w-full flex justify-center"><p>کد ملی</p></div> },
  { name: "agencyName", title: <div className="w-full flex justify-center"><p>نام کاریابی</p></div> },
  { name: "city", title: <div className="w-full flex justify-center"><p>شهرستان</p></div> },
  { name: "karyabiType", title: <div className="w-full flex justify-center"><p>نوع کاریابی</p></div> },
  { name: "lastModidiedDate", title: <div className="w-full flex justify-center"><p>تاریخ آخرین تغییر</p></div> },
  { name: "lastVaziat", title: <div className="w-full flex justify-center"><p>وضعیت</p></div> },
];

const baseRows = [
  {
    id: 1,
    fullName: "علی الهیاری",
    trackingCode: "۱۲۵۶۹۸۴۵۶۵۶",
    nationalCode: "۰۰۲۰۳۶۹۸۵۲",
    agencyName: "فراپویش نماد تهرانیان",
    city: "تهران",
  },
  {
    id: 2,
    fullName: "زهرا محمدی",
    trackingCode: "۹۸۷۴۵۲۱۰۳۳",
    nationalCode: "۰۰۵۷۸۹۶۵۴۲",
    agencyName: "توسعه هوشمند ورنا ایرانیان",
    city: "اصفهان",
  },
  {
    id: 3,
    fullName: "مهدی رضایی",
    trackingCode: "۷۴۵۶۱۲۳۹۸۰",
    nationalCode: "۱۴۰۰۵۶۳۲۱۴",
    agencyName: "رهپویان ایرانیان",
    city: "مشهد",
  },
];

const ProvincialReport = () => {

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [tableLoading, setTableLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [viewInfoModal, setViewInfoModal] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);

  const [filters, setFilters] = useState({
    nationalCode: "",
    trackingCode: "",
    agencyName: "",
  });
  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const getTableData = async () => {
    setTableLoading(true);
    try {
      var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
      const response = await axiosReq("expert/GetEstelam?pageNumber=" + page + "&pageSize=" + row + "&nationalCode=" + filters.nationalCode + "&rahgiriCode=" + filters.trackingCode + "&karyabiName=" + filters.agencyName, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          id: index + 1,
          fullName: u.fullName,
          trackingCode: u.rahgiriCode,
          nationalCode: u.nationalCode,
          agencyName: u.karyabiName,
          city: u.shahrestanName,
          karyabiType: u.karyabiType,
          lastModidiedDate: u.lastModidiedDate,
          lastVaziat: u.lastVaziat,
        }));

        setTableData(mapped);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    }
    finally {
      setTableLoading(false);
    }
  };

  useEffect(() => {
    getTableData();
  }, []);

  const tableData1 = tableData.map((row) => ({
    row: (
      <div className="w-full flex justify-start"><p>{row.id}</p></div>
    ),
    fullName: (
      <div className="w-full flex justify-start"><p>{row.fullName}</p></div>
    ),
    trackingCode: (
      <div className="w-full flex justify-center"><p>{row.trackingCode}</p></div>
    ),
    nationalCode: (
      <div className="w-full flex justify-center"><p>{row.nationalCode}</p></div>
    ),
    agencyName: (
      <div className="w-full flex justify-center text-center"><p>{row.agencyName}</p></div>
    ),
    city: (
      <div className="w-full flex justify-center"><p>{row.city}</p></div>
    ),
    karyabiType: (
      <div className="w-full flex justify-center"><p>{row.karyabiType}</p></div>
    ),
    lastModidiedDate: (
      <div className="w-full flex justify-center"><p>{row.lastModidiedDate}</p></div>
    ),
    lastVaziat: (
      <div className='w-full flex justify-center'><div onClick={() => { setSelectedStatus(row.lastVaziat); setViewInfoModal(true); }} className='cursor-pointer'><Info /></div></div>
    ),
  }));
  const exportUrl = useMemo(() => {
    return (
      "expert/GetEstelam?pageNumber=" + 1 +
      "&pageSize=" + 100000 + "&nationalCode=" + filters.nationalCode + "&rahgiriCode=" + filters.trackingCode +
      "&karyabiName=" + filters.agencyName

    );
  }, [
    filters.nationalCode, filters.trackingCode, filters.agencyName
  ]);

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[30px] pb-[70px]">
        {/* عنوان صفحه */}
        <div className="w-full flex items-center justify-between">
          <p className="font-IRANYekanExtra text-[18px] text-black">
            استعلام و گزارش‌گیری
          </p>

          <div className="w-[160px]">
            <MainButton
              label="گزارش‌گیری"
              icon={<Analysis color={"#86BBD8"} />}
              onClick={() => setExcelOpen(true)}
            />
          </div>
        </div>

        {/* ردیف فیلترها + دکمه‌ها (همه در یک خط) */}
        <div className="w-full mt-6 grid grid-cols-12 gap-3 items-end">
          {/* 1) نام کاریابی */}
          <div className="col-span-4 md:col-span-6 xs:col-span-12">
            <MainInput2
              label="جستجو"
              holder="بر اساس نام،نام خانوادگی،نام کاریابی"
              value={filters.agencyName}
              onChange={(e) => updateFilter('agencyName', e.target.value)}

            />
          </div>

          {/* 2) کد رهگیری */}
          <div className="col-span-3 md:col-span-6 xs:col-span-12">
            <MainInput2
              label="کد رهگیری"
              holder="مثلاً 125698..."
              value={filters.trackingCode}
              onChange={(e) => updateFilter('trackingCode', e.target.value)}

            />
          </div>

          {/* 3) کد ملی */}
          <div className="col-span-3 md:col-span-6 xs:col-span-12">
            <MainInput2
              label="کد ملی"
              holder="مثلاً 0012345678"
              value={filters.nationalCode}
              onChange={(e) => updateFilter('nationalCode', e.target.value)}

            />
          </div>

          {/* دکمه‌ها کنار اینپوت‌ها */}
          <div className="col-span-2 md:col-span-6 xs:col-span-12 flex gap-2 justify-end">
            {/* سرچ */}
            <div className="w-[140px]">
              <MainButton onClick={() => getTableData()} label="جستجو" />
            </div>
          </div>
        </div>

        {/* جدول */}
        <div className="w-full mt-6">
          {tableLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :
            <MainTable2 data={tableData1} columns={tableColumns} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
          }
        </div>
      </div>

      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={tableColumns}
              fileName="گزارش.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((u, idx) => ({
                  row: idx + 1,
                  id: u.row ?? idx,
                  fullName: u.fullName,
                  trackingCode: u.rahgiriCode,
                  nationalCode: u.nationalCode,
                  agencyName: u.karyabiName,
                  city: u.shahrestanName,
                  karyabiType: u.karyabiType,
                  lastModidiedDate: u.lastModidiedDate,
                  lastVaziat: u.lastVaziat,
                }))
              }
            />
          }
        />

      )}

      {viewInfoModal && (
        <MainModal
          title={'آخرین وضعیت'}

          setShowModal={setViewInfoModal}
          text={
            <p className='font-IRANYekanBold text-[17px]'>{selectedStatus}</p>
          }
        />
      )}
    </div>
  );
};

export default ProvincialReport;
