// src/components/Boxes/DetailBox6.jsx
import React, { useEffect, useMemo, useState } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Cross from "../../../assets/icons/UserIcon/Cross";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../ExcelExportModal";
import { apiUrl } from "../../../commons/inFormTypes";

const jobTypeOptions = [
  { id: 0, name: "همه انواع کاریابی" },
  { id: 1, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 2, name: "کاریابی خارجی" },
];

const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
];

const DetailBox6 = ({ provinceKey, provinceName }) => {
  const [activeTab, setActiveTab] = useState("real");
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");

  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [excelOpen, setExcelOpen] = useState(false);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  // =========================
  // API
  // =========================
  const loadData = async () => {
    if (!provinceKey) {
      setRows([]);
      setCount(0);
      return;
    }

    try {
      setLoading(true);

      const url =
        "setad/GetEteras" +
        "?ostanCode=" + provinceKey +
        "&&noeShakhsCo=" + (activeTab === "real" ? 1 : 2) +
        "&search=" + (searchText || "") +
        "&karyabiTypeId=" + (selectedJobType?.id || 0) +
        "&requestType=" + (selectedLicenseType?.id || "") +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");
      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: <p>{(page - 1) * row + index + 1}</p>,
        city: <p>{item.shahrestan || "-"}</p>,
        fullName: <p>{item.namesherkat || `${item.name} ${item.family}`}</p>,
        nationalId: <p>{item.codeMelli}</p>,
        agencyName: <p>{item.karyabiName}</p>,
        jobType: <p>{item.karyabiType}</p>,
        licenseType: <p>{item.reqValue}</p>,
        mobile: <p>{item.mobile}</p>,
        requestType: <p>{item.reqStarted}</p>,
        isOldAgency: (
          item.oldKaryabi ? (
            <div className="bg-lightGreen w-[32px] h-[32px] rounded-full flex items-center justify-center">
              <Ok />
            </div>
          ) : (
            <div className="bg-lightRed w-[32px] h-[32px] rounded-full flex items-center justify-center">
              <Cross stroke="#c00000" />
            </div>
          )
        ),
        appealDate: <p>{item.sendEterasDate}</p>,
        centralBoardOpinion: <p>{item.vazNazar}</p>,
        boardReply: <p>{item.setad_Response}</p>,
        view: (
          <button className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
            <Eye color="#F6AE2D" />
          </button>
        ),
      }));

      setRows(mapped);
      setCount(total);
    } catch (e) {
      console.error("❌ GetEteras API Error:", e);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [
    activeTab,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
  ]);

  const identityLabel =
    activeTab === "real" ? "کد ملی" : "شناسه ملی / شماره ثبت";

  const columns = [
    { name: "row", title: "ردیف" },
    { name: "city", title: "شهرستان" },
    { name: "fullName", title: "نام و نام خانوادگی" },
    { name: "nationalId", title: identityLabel },
    { name: "agencyName", title: "نام کاریابی" },
    { name: "jobType", title: "نوع کاریابی" },
    { name: "licenseType", title: "نوع مجوز" },
    { name: "mobile", title: "موبایل" },
    { name: "requestType", title: "نوع درخواست" },
    { name: "isOldAgency", title: "کاریابی قدیمی" },
    { name: "appealDate", title: "تاریخ ثبت اعتراض" },
    { name: "centralBoardOpinion", title: "نظر هیئت مرکزی" },
    { name: "boardReply", title: "پاسخ هیئت به اعتراض" },
    { name: "view", title: "مشاهده" },
  ];
  const exportUrl = useMemo(() => {
    return (
      apiUrl+"setad/GetEteras" +
      "?ostanCode=" + provinceKey +
      "&&noeShakhsCo=" + (activeTab === "real" ? 1 : 2) +
      "&search=" + (searchText || "") +
      "&karyabiTypeId=" + (selectedJobType?.id || 0) +
      "&requestType=" + (selectedLicenseType?.id || "") +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + page +
      "&pageSize=" + 100000
    );
  }, [
    provinceKey,
    activeTab,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
  ]);
  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <div className="w-full flex justify-center mb-8 gap-2">
          <button
            onClick={() => { setActiveTab("real"); setPage(1); }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra ${activeTab === "real" ? "bg-mainBlue text-white" : "bg-[#E5E5E5]"}`}
          >
            شخص حقیقی
          </button>
          <button
            onClick={() => { setActiveTab("legal"); setPage(1); }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra ${activeTab === "legal" ? "bg-mainBlue text-white" : "bg-[#E5E5E5]"}`}
          >
            شخص حقوقی
          </button>
        </div>

        {/* SEARCH */}
        <div className="w-full flex justify-start mb-6">
          <div className="w-full max-w-[460px]">
            <MainInput2
              label="جستجو"
              holder="نام، کدملی، نام کاریابی و ..."
              value={searchText}
              onChange={(e) => { setSearchText(e.target.value); setPage(1); }}
            />
          </div>
        </div>

        {/* FILTERS */}
        <div className="w-full flex flex-wrap justify-between gap-4 mb-6">

          <div className="flex gap-3 flex-wrap">

            <div className="w-[200px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                onChange={(v) => { setSelectedJobType(v); setPage(1); }}
              />
            </div>

            <div className="w-[200px]">
              <MainInput2
                label="نوع مجوز"
                listBox
                listItems={licenseTypeOptions}
                onChange={(v) => { setSelectedLicenseType(v); setPage(1); }}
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

          <div className="w-[220px]">
            <MainButton
              label="دانلود خروجی اکسل"
              icon={<Analysis />}
              onClick={() => setExcelOpen(true)} />

          </div>

        </div>

        {/* TABLE */}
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
        {excelOpen && (
          <MainModal
            mid
            setShowModal={setExcelOpen}
            title="انتخاب ستون‌های خروجی اکسل"
            text={
              <ExportExcel
                apiUrl={exportUrl}
                columns={columns}
                fileName="گزارش کاریابی‌های معترض شده.xlsx"
                onClose={() => setExcelOpen(false)}
                mapData={(apiData) =>
                  apiData.map((x, idx) => ({
                    row: idx + 1,
                    id: x.row ?? idx,
                    city: x.city,
                    fullName: x.fullName,
                    nationalId: x.nationalCode,
                    agencyName: x.karyabiName,
                    jobType: x.karyabiType,
                    licenseType: x.requestType,
                    mobile: x.mobile,
                    requestType: x.reqStarted,
                    isOldAgency:
                      x.oldKaryabi,
                    appealDate: x.sendEterasDate,
                    centralBoardOpinion: x.vazNazar,
                    boardReply: x.setad_Response,
                  }))
                }
              />
            }
          />

        )}
      </div>
    </div>
  );
};

export default DetailBox6;
