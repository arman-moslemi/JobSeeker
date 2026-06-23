// src/components/Boxes/DetailBox4.jsx
import React, { useEffect, useMemo, useState } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Cross from "../../../assets/icons/UserIcon/Cross";
import Download from "../../../assets/icons/UserIcon/Download";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../ExcelExportModal";
import { apiUrl } from "../../../commons/inFormTypes";
import { useNavigate } from "react-router-dom";

// نوع کاریابی
const jobTypeOptions = [
  { id: 0, name: "همه انواع کاریابی" },
  { id: 1, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 2, name: "کاریابی خارجی" },
];

// نوع مجوز
const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
  // { id: 3, name: "اصلاح" },
  // { id: 4, name: "توسعه" },
  // { id: 5, name: "بهسازی" },
  // { id: 6, name: "انتقال" },
  // { id: 8, name: "تعلیق" },
  // { id: 9, name: "ابطال" },
  // { id: 10, name: "لغو" },
];

const DetailBox4 = ({ provinceKey, provinceName }) => {
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);
  const [excelOpen, setExcelOpen] = useState(false);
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
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
    const navigate = useNavigate();

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("real");

  const getList = async () => {
    if (!provinceKey) {
      setRows([]);
      setCount(0);
      return;
    }

    setLoading(true);
    try {
      const url =
        "setad/GetIssuedLicenseByTakhasos" +
        "?ostanCode=" + (provinceKey || "") +
        "&search=" + (searchText || "") +
        "&shahrestanCode=" + (selectedCity?.id || 0) +
        "&karyabiTypeId=" + (selectedJobType?.id || 0) +
        "&requestTypeId=" + (selectedLicenseType?.id || 0) +
        "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");

      const apiData = res?.data?.data?.data || [];
      const totalCount = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: (
          <div className="w-full flex justify-start">
            <p>{item.row ?? (page - 1) * row + index + 1}</p>
          </div>
        ),
        city: (
          <div className="w-full flex justify-start">
            <p>{item.ostan || "-"}</p>
          </div>
        ),
        fullName: (
          <div className="w-full flex justify-start">
            <p>{item.fullName || "-"}</p>
          </div>
        ),
        nationalId: (
          <div className="w-full flex justify-start">
            <p>{item.nationalCode || "-"}</p>
          </div>
        ),
        agencyName: (
          <div className="w-full flex justify-start">
            <p>{item.karyabiName || "-"}</p>
          </div>
        ),
        jobType: (
          <div className="w-full flex justify-center">
            <p>{item.karyabiType || "-"}</p>
          </div>
        ),
        licenseType: (
          <div className="w-full flex justify-center">
            <p>{item.requestType || "-"}</p>
          </div>
        ),
        mobile: (
          <div className="w-full flex justify-center">
            <p>{item.mobile || "-"}</p>
          </div>
        ),
        referredBy: (
          <div className="w-full flex justify-center">
            <p>{item.moarefiTitle || "-"}</p>
          </div>
        ),
        oldAgency: (
          <div className="w-full flex justify-center">
            {item.oldKaryabi && item.oldKaryabi !== "" ? (
              <div className="bg-lightGreen w-[40px] h-[40px] rounded-full flex items-center justify-center">
                <Ok />
              </div>
            ) : (
              <div className="bg-lightRed w-[40px] h-[40px] rounded-full flex items-center justify-center">
                <Cross stroke="#c00000" />
              </div>
            )}
          </div>
        ),
        operation: (
          <div className="w-full flex justify-center gap-2">
            {/* <button className="w-[40px] h-[40px] rounded-full bg-lightBlue flex items-center justify-center">
              <Download />
            </button> */}
            <button onClick={()=>navigate("/setad/request/D010/"+item.idm)} className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
              <Eye color={"#F6AE2D"} />
            </button>
          </div>
        ),
      }));

      setRows(mapped);
      setCount(totalCount);
    } catch (error) {
      console.error("❌ GetIssuedLicenseByTakhasos API Error:", error);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getList();
  }, [
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    selectedCity,
    fromDate,
    toDate,
    page,
    row,
    activeTab
  ]);

  const columns = [
    {
      name: "row",
      title: (
        <div className="w-full flex justify-start">
          <p>ردیف</p>
        </div>
      ),
    },
    {
      name: "city",
      title: (
        <div className="w-full flex justify-start">
          <p>شهرستان</p>
        </div>
      ),
    },
    {
      name: "fullName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام و نام خانوادگی</p>
        </div>
      ),
    },
    {
      name: "nationalId",
      title: (
        <div className="w-full flex justify-start">
          <p>کد ملی</p>
        </div>
      ),
    },
    {
      name: "agencyName",
      title: (
        <div className="w-full flex justify-start">
          <p>نام کاریابی</p>
        </div>
      ),
    },
    {
      name: "jobType",
      title: (
        <div className="w-full flex justify-center">
          <p>نوع کاریابی</p>
        </div>
      ),
    },
    {
      name: "licenseType",
      title: (
        <div className="w-full flex justify-center">
          <p>نوع مجوز</p>
        </div>
      ),
    },
    {
      name: "mobile",
      title: (
        <div className="w-full flex justify-center">
          <p>موبایل</p>
        </div>
      ),
    },
    {
      name: "referredBy",
      title: (
        <div className="w-full flex justify-center">
          <p>نهاد معرفی کننده</p>
        </div>
      ),
    },
    {
      name: "oldAgency",
      title: (
        <div className="w-full flex justify-center">
          <p>کاریابی قدیمی</p>
        </div>
      ),
    },
    {
      name: "operation",
      title: (
        <div className="w-full flex justify-center">
          <p>عملیات</p>
        </div>
      ),
    },
  ];

  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
      selectedJobType,
      selectedLicenseType,
      fromDate,
      toDate,
      provinceKey,
      provinceName,
    });
  };
  const exportUrl = useMemo(() => {
    return (
       "setad/GetIssuedLicenseByTakhasos" +
      "?ostanCode=" + (provinceKey || "") +
      "&search=" + (searchText || "") +
      "&shahrestanCode=" + (selectedCity?.id || 0) +
      "&karyabiTypeId=" + (selectedJobType?.id || 0) +
      "&requestTypeId=" + (selectedLicenseType?.id || 0) +
      "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + 1 +
      "&pageSize=" + 100000
    );
  }, [
    provinceKey,
    searchText,
    selectedJobType,
    selectedLicenseType,
    fromDate,
    toDate,
    page,
    row,
    activeTab
  ]);
  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">
        {/* تب‌ها */}
        <div className="w-full flex justify-center mb-8 gap-2">
          <button
            type="button"
            onClick={() => {setActiveTab("real");setPage(1)}}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${activeTab === "real"
                ? "bg-mainBlue text-white"
                : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقیقی
          </button>
          <button
            type="button"
            onClick={() => {setActiveTab("legal");setPage(1)}}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${activeTab === "legal"
                ? "bg-mainBlue text-white"
                : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقوقی
          </button>
        </div>
        {/* سرچ */}
        <div className="w-full flex justify-start mb-6">
          <div className="w-full max-w-[560px]">
            <MainInput2
              label={"جستجو"}
              holder="جستجو بر اساس نام و نام خانوادگی متقاضی، کدملی و نام کاریابی و ..."
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setPage(1);
              }}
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

        {/* فیلترها */}
        <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            <div className="w-[180px]">
              <MainInput2
                label="نوع کاریابی"
                listBox
                listItems={jobTypeOptions}
                listBoxHolder="نوع کاریابی"
                onChange={(v) => {
                  setSelectedJobType(v);
                  setPage(1);
                }}
              />
            </div>

            <div className="w-[180px]">
              <MainInput2
                label="نوع مجوز"
                listBox
                listItems={licenseTypeOptions}
                listBoxHolder="نوع مجوز"
                onChange={(v) => {
                  setSelectedLicenseType(v);
                  setPage(1);
                }}
              />
            </div>

            <div className="w-[180px]">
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

            <div className="w-[180px]">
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

          <div className="w-[220px]">
            <MainButton
              label="دانلود خروجی اکسل"
              icon={<Analysis />}
              onClick={() => setExcelOpen(true)} />
            
          </div>
        </div>

        {/* جدول */}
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
              fileName="گزارش مشخصات دریافت‌کنندگان مجوز.xlsx"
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
                  referredBy: x.moarefiTitle,
                  oldAgency: x.oldKaryabi
                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox4;
