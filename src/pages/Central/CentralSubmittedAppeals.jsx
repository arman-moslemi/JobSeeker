import React, { useEffect, useState } from "react";
import { MainButton, MainInput2, MainTable2 } from "../../components";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import Date from "../../assets/icons/UserIcon/Date";
import Eye from "../../assets/icons/UserIcon/Eye";
import { axiosReq } from "../../commons/axiosReq"; // فرض بر وجود این ماژول
import { useNavigate } from "react-router-dom";

const jobTypeOptions = [
  { id: 0, name: "همه انواع کاریابی" },
  { id: 2, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 5, name: "کاریابی خارجی" },
];

const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 1, name: "صدور" },
  { id: 2, name: "تمدید" },
];

const CentralSubmittedAppeals = () => {
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadData = async () => {
    try {
      setLoading(true);
      // ساخت URL با پارامترها (فرض بر اینکه برای کل کشور است، ostanCode حذف یا null ارسال می‌شود)
      const url = `setad/GetEteras?pageNumber=${page}&pageSize=${row}&search=${searchText || ""}&karyabiTypeId=${selectedJobType?.id || 0}&requestType=${selectedLicenseType?.id || ""}&startDate=${fromDate || ""}&endDate=${toDate || ""}`;

      const res = await axiosReq(url, "get");
      const apiData = res?.data?.data?.data || [];
      const total = res?.data?.data?.count || 0;

      const mapped = apiData.map((item, index) => ({
        row: <div className="flex justify-start">{(page - 1) * row + index + 1}</div>,
        province: <div className="flex justify-start">{item.ostan}</div>,
        city: <div className="flex justify-start">{item.shahrestan}</div>,
        fullName: <div className="flex justify-start">{item.namesherkat || `${item.name} ${item.family}`}</div>,
        nationalId: <div className="flex justify-start">{item.codeMelli}</div>,
        agencyName: <div className="flex justify-start">{item.karyabiName}</div>,
        jobType: <div className="flex justify-center">{item.karyabiType}</div>,
        licenseType: <div className="flex justify-center">{item.reqValue}</div>,
        appealDate: <div className="flex justify-center">{item.sendEterasDate}</div>,
        requestStatus: <div className="flex justify-center">{item.vazNazar}</div>,
        view: (
          <div className="flex justify-center">
            <button onClick={()=>navigate(`/central/request/${item.karyabiType==2?"K991":"D991"}/`+item.idM)} className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
              <Eye color="#F6AE2D" />
            </button>
          </div>
        ),
      }));

      setRows(mapped);
      setCount(total);
    } catch (e) {
      console.error("Error loading data:", e);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [page, row, searchText, selectedJobType, selectedLicenseType, fromDate, toDate]);

  const columns = [
    { name: "row", title: "ردیف" },
    { name: "province", title: "استان" },
    { name: "city", title: "شهرستان" },
    { name: "fullName", title: "نام و نام خانوادگی" },
    { name: "nationalId", title: "کد ملی" },
    { name: "agencyName", title: "نام کاریابی" },
    { name: "jobType", title: "نوع کاریابی" },
    { name: "licenseType", title: "نوع مجوز" },
    { name: "appealDate", title: "تاریخ ثبت اعتراض" },
    { name: "requestStatus", title: "وضعیت" },
    { name: "view", title: "مشاهده" },
  ];

  return (
    <div className="w-full px-[23px] pt-[32px] pb-[40px]">
      <div className="w-full bg-white rounded-[15px] px-[24px] pt-[32px] pb-[40px]">
        <div className="w-full flex items-center justify-between mb-6">
          <div className="w-full max-w-[480px]">
            <MainInput2
              label="جستجو"
              holder="نام، کدملی، نام کاریابی و ..."
              value={searchText}
              onChange={(e) => { setSearchText(e.target.value); setPage(1); }}
            />
          </div>
          <div className="w-[180px]">
            <MainButton label="گزارش‌گیری" icon={<Analysis />} />
          </div>
        </div>

        <div className="w-full grid grid-cols-4 gap-4 mb-6">
          <MainInput2 label="نوع کاریابی" listBox listItems={jobTypeOptions} onChange={(v) => { setSelectedJobType(v); setPage(1); }} />
          <MainInput2 label="نوع مجوز" listBox listItems={licenseTypeOptions} onChange={(v) => { setSelectedLicenseType(v); setPage(1); }} />
          <MainInput2 label="از تاریخ" date value={fromDate} onChange={(v) => { setFromDate(v); setPage(1); }} />
          <MainInput2 label="تا تاریخ" date value={toDate} onChange={(v) => { setToDate(v); setPage(1); }} />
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
    </div>
  );
};

export default CentralSubmittedAppeals;
