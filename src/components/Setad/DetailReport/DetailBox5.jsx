// DetailBox5.jsx
import React, { useEffect, useMemo, useState } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Cross from "../../../assets/icons/UserIcon/Cross";
import { axiosReq } from "../../../commons/axiosReq";
import { apiUrl } from "../../../commons/inFormTypes";
import ExportExcel from "../ExcelExportModal";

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

const DetailBox5 = ({ provinceKey, provinceName }) => {
  const [activeTab, setActiveTab] = useState("real"); // real | legal
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [userCityResData, setUserCityResData] = useState(null);
  const getCityList = async (provinceId) => {

    try {
      const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceKey}`, "get");
      if (res?.status === 200 || res?.status === 204) {
        var cit = [{ id: 0, name: "همه شهرستانها" }]
        res.data.data.map(item => (

          cit.push({
            id: item.code,
            name: item.name,
          })));
        setUserCityResData(cit);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };
  useEffect(() => {
    getCityList();
  }, [])
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [excelOpen, setExcelOpen] = useState(false);

  // ==================================================
  //  Call API
  // ==================================================
  const loadData = async () => {
    if (!provinceKey) {
      setRows([]);
      setCount(0);
      return;
    }

    try {
      setLoading(true);

      const url =
        "setad/GetIssuedLicenseByHerasat" +
        "?ostanCode=" + provinceKey +
        "&noeShakhsCo=" + (activeTab === "real" ? 1 : 2) +
        "&search=" + (searchText || "") +
        "&shahrestanCode=" + (selectedCity?.id || 0) +
        "&karyabiTypeId=" + (selectedJobType?.id || 0) +
        "&requestTypeId=" + (selectedLicenseType?.id || 0) +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");
      const apiData = res?.data?.data?.data || [];
      const totalCount = res?.data?.data?.count || 0;

      const mapped = apiData.map((item) => ({
        row: (
          <div className="w-full flex justify-start">
            <p>{item.row}</p>
          </div>
        ),
        city: (
          <div className="w-full flex justify-start">
            <p>{provinceName}</p>
          </div>
        ),
        fullName: (
          <div className="w-full flex justify-start">
            <p>{item.fullName}</p>
          </div>
        ),
        nationalId: (
          <div className="w-full flex justify-start">
            <p>{item.nationalCode}</p>
          </div>
        ),
        agencyName: (
          <div className="w-full flex justify-start">
            <p>{item.karyabiName}</p>
          </div>
        ),
        jobType: (
          <div className="w-full flex justify-center">
            <p>{item.karyabiType}</p>
          </div>
        ),
        licenseType: (
          <div className="w-full flex justify-center">
            <p>{item.requestType}</p>
          </div>
        ),
        mobile: (
          <div className="w-full flex justify-center">
            <p>{item.mobile}</p>
          </div>
        ),
        requestStatus: (
          <div className="w-full flex justify-center">
            <p>{item.requestType}</p>
          </div>
        ),
        isOldAgency: (
          <div className="w-full flex justify-center">
            {item.oldKaryabi && item.oldKaryabi !== "" ? (
              <div className="bg-lightGreen w-[32px] h-[32px] flex items-center justify-center rounded-full">
                <Ok />
              </div>
            ) : (
              <div className="bg-lightRed w-[32px] h-[32px] flex items-center justify-center rounded-full">
                <Cross stroke="#c00000" />
              </div>
            )}
          </div>
        ),
        securityOpinionDate: (
          <div className="w-full flex justify-center">
            <p>{item.date}</p>
          </div>
        ),
        securityOpinion: (
          <div className="w-full flex justify-center">
            <p>{item.takhasos}</p>
          </div>
        ),
        description: (
          <div className="w-full flex justify-center">
            <p>{item.description}</p>
          </div>
        ),
      }));

      setRows(mapped);
      setCount(totalCount);
    } catch (err) {
      console.error("❌ API DetailBox5 Error:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  // Trigger on filters
  useEffect(() => {
    loadData();
  }, [
    activeTab,
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
    selectedCity
  ]);

  const identityLabel =
    activeTab === "real" ? "کد ملی" : "شناسه ملی / شماره ثبت";

  // ==================================================
  //  Columns
  // ==================================================
  const columns = [
    { name: "row", title: <div className="w-full flex justify-start"><p>ردیف</p></div> },
    { name: "city", title: <div className="w-full flex justify-start"><p>شهرستان</p></div> },
    { name: "fullName", title: <div className="w-full flex justify-start"><p>نام و نام خانوادگی</p></div> },
    { name: "nationalId", title: <div className="w-full flex justify-start"><p>{identityLabel}</p></div> },
    { name: "agencyName", title: <div className="w-full flex justify-start"><p>نام کاریابی</p></div> },
    { name: "jobType", title: <div className="w-full flex justify-center"><p>نوع کاریابی</p></div> },
    { name: "licenseType", title: <div className="w-full flex justify-center"><p>نوع مجوز</p></div> },
    { name: "mobile", title: <div className="w-full flex justify-center"><p>موبایل</p></div> },
    { name: "requestStatus", title: <div className="w-full flex justify-center"><p>وضعیت تقاضا</p></div> },
    { name: "isOldAgency", title: <div className="w-full flex justify-center"><p>کاریابی قدیمی</p></div> },
    { name: "securityOpinionDate", title: <div className="w-full flex justify-center"><p>تاریخ ثبت نظر حراست</p></div> },
    { name: "securityOpinion", title: <div className="w-full flex justify-center"><p>نظر حراست</p></div> },
    { name: "description", title: <div className="w-full flex justify-center"><p>توضیحات</p></div> },
  ];

  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
      tab: activeTab,
      karyabiTypeId: selectedJobType?.id,
      requestTypeId: selectedLicenseType?.id,
      fromDate,
      toDate,
      provinceKey,
    });
  };
  const exportUrl = useMemo(() => {
    return (
      "setad/GetIssuedLicenseByHerasat" +
      "?ostanCode=" + provinceKey +
      "&noeShakhsCo=" + (activeTab === "real" ? 1 : 2) +
      "&search=" + (searchText || "") +
      "&shahrestanCode=" + (selectedCity?.id || 0) +
      "&karyabiTypeId=" + (selectedJobType?.id || 0) +
      "&requestTypeId=" + (selectedLicenseType?.id || 0) +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + 1 +
      "&pageSize=" + 100000
    );
  }, [
    activeTab,
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,selectedCity
  ]);
  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">

        <div className="w-full flex justify-center mb-8 gap-2">
          <button
            onClick={() => { { setActiveTab("real"); setPage(1) }; setPage(1); }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra ${activeTab === "real" ? "bg-mainBlue text-white" : "bg-[#E5E5E5]"}`}
          >
            شخص حقیقی
          </button>
          <button
            onClick={() => { { setActiveTab("legal"); setPage(1) }; setPage(1); }}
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
          <div className="w-[300px] mx-5">

            <MainInput2
              label={'(شهرستان)'}
              listBox={true}
              onChange={setSelectedCity}
              listItems={userCityResData}
              listBoxHolder={'انتخاب کنید'}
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
              fileName="گزارش نظرات حراست.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((x, idx) => ({
                  row: idx + 1,
                  id: x.row ?? idx,
                  city: x.city,
                  fullName: x.fullName,
                  nationalId: x.nationalCode,
                  licenseType: x.requestType,
                  mobile: x.mobile
                  ,
                  requestStatus: x.requestType,
                  isOldAgency: x.oldKaryabi,
                  securityOpinionDate: x.date,
                  securityOpinion: x.takhasos,
                  description: x.description,
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox5;
