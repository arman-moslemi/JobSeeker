import React, { useState, useEffect, useMemo, useCallback } from "react";
import { MainButton, MainInput2, MainModal, MainTable2 } from "../..";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Ok from "../../../assets/icons/UserIcon/Ok";
import Cross from "../../../assets/icons/UserIcon/Cross";
import { axiosReq } from "../../../commons/axiosReq";
import ExportExcel from "../ExcelExportModal";
import { apiUrl } from "../../../commons/inFormTypes";
import { useNavigate } from "react-router-dom";
import moment from "jalali-moment";

// نوع کاریابی
const jobTypeOptions = [
  { id: 0, name: "همه انواع کاریابی" },
  { id: 1, name: "کاریابی داخلی - فیزیکی" },
  { id: 3, name: "کاریابی داخلی - الکترونیکی" },
  { id: 4, name: "کاریابی داخلی - دریایی" },
  { id: 2, name: "کاریابی خارجی" },
];

// نوع مجوز (فعلاً در متد C# نداریم، اگر بعداً اضافه شد، اینجا را هم هماهنگ کن)
const licenseTypeOptions = [
  { id: 0, name: "همه انواع مجوز" },
  { id: 2, name: "صدور" },
  { id: 3, name: "تمدید" },
];

const DetailBox3 = ({ provinceKey, provinceName }) => {
  const [selectedJobType, setSelectedJobType] = useState(null);
  const [selectedLicenseType, setSelectedLicenseType] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [fromDate, setFromDate] = useState(null); // تاریخ شروع (جلالی string)
  const [toDate, setToDate] = useState(null);     // تاریخ پایان (جلالی string)
  const [excelOpen, setExcelOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(null);
  const [userCityResData, setUserCityResData] = useState(null);
  const [lastResData, setLastResData] = useState(null);
  const [selectedLast, setSelectedLast] = useState(null);
  const [show, setShow] = useState(false);
  const [tableData, setTableData] = useState([]);
const [selectedId, setSelectedId] = useState(null);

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

  const getLastList = async () => {

    try {
      const res = await axiosReq(`baseInfo/GetMainVaziat`, "get");
      console.log(res?.data)
      if (res?.status === 200 || res?.status === 204) {
        var cit = [{ id: 0, name: "همه وضعیتها" }]
        res.data.map(item => (

          cit.push({
            id: item.code,
            name: item.desc1,
          })));
        setLastResData(cit);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };
  useEffect(() => {
    getLastList();
  }, [])
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);

  const [rows, setRows] = useState([]);
  const [count, setCount] = useState(0);
  const [page2, setPage2] = useState(1);
  const [row2, setRow2] = useState(10);

  const [count2, setCount2] = useState(0);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("real");
  const navigate = useNavigate();



  // 🟦 فراخوانی API
  const getList = async () => {
    if (!provinceKey) {
      setRows([]);
      setCount(0);
      return;
    }

    setLoading(true);
    try {
      // اگر API تو POST است:
      const url =
        "setad/AllMoteghazis" +
        "?ostanCode=" + (provinceKey || "") +
        "&search=" + (searchText || "") +
        "&shahrestanCode=" + (selectedCity?.id || 0) +
        "&karyabiType=" + (selectedJobType?.id || 0) +
        "&requestTypeId=" + (selectedLicenseType?.id || 0) +
        "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
        "&vaziatCo=" + (selectedLast?.id || 0) +
        "&startDate=" + (fromDate || "") +
        "&endDate=" + (toDate || "") +
        "&pageNumber=" + page +
        "&pageSize=" + row;

      const res = await axiosReq(url, "get");


      const data = res?.data?.data?.data || res?.data?.data || [];
      const total = res?.data?.data?.count ?? res?.data?.count ?? 0;

      const mapped = data.map((item, index) => ({
        row: (
          <div className="w-full flex justify-start">
            <p>{(page - 1) * row + index + 1}</p>
          </div>
        ),
        city: (
          <div className="w-full flex justify-start">
            <p>{item.city}</p>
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
        regDateApplicant: (
          <div className="w-full flex justify-center">
            <p>{item.applicantDate}</p>
          </div>
        ),
        regDateLastStatus: (
          <div className="w-full flex justify-center">
            <p>{item.lastStatusDate}</p>
          </div>
        ),
        status: (
          <div className="w-full flex justify-center">
            <p>{item.status}</p>
          </div>
        ),
        docsDeadline: (
          <div className="w-full flex justify-center">
            <p>{item.docsDeadline}</p>
          </div>
        ),
        judgeDeadline: (
          <div className="w-full flex justify-center">
            <p>{item.judgeDeadline}</p>
          </div>
        ),
        oldAgency: (
          <div className="w-full flex justify-center">
            {item.oldAgency ? (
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
        history: (
          <div className="w-full flex justify-center">
            <button onClick={() => {getTableData(item.id);setSelectedId(item.id)}} className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
              <Eye color={"#F6AE2D"} />
            </button>
          </div>
        ),
        view: (
          <div className="w-full flex justify-center">
            <button onClick={() => navigate("/setad/request/D010/" + item.id)} className="w-[40px] h-[40px] rounded-full bg-lightYellow flex items-center justify-center">
              <Eye color={"#F6AE2D"} />
            </button>
          </div>
        ),

      }));

      setRows(mapped);
      setCount(total);
    } catch (err) {
      console.error("❌ Error fetching AllMoteghazis:", err);
      setRows([]);
      setCount(0);
    } finally {
      setLoading(false);
    }
  };

  // 🟦 useEffect برای گرفتن دیتا
  useEffect(() => {
    getList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provinceKey, activeTab, searchText, selectedJobType, selectedLicenseType, selectedCity,
    selectedLast, fromDate, toDate, page, row]);

  // ستون‌ها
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
      name: "regDateApplicant",
      title: (
        <div className="w-full flex justify-center">
          <p>تاریخ ثبت نام متقاضی</p>
        </div>
      ),
    },
    {
      name: "regDateLastStatus",
      title: (
        <div className="w-full flex justify-center">
          <p>تاریخ ثبت آخرین وضعیت</p>
        </div>
      ),
    },
    {
      name: "status",
      title: (
        <div className="w-full flex justify-center">
          <p>وضعیت درخواست</p>
        </div>
      ),
    },
    {
      name: "docsDeadline",
      title: (
        <div className="w-full flex justify-center">
          <p>اتمام مهلت بررسی مدارک</p>
        </div>
      ),
    },
    {
      name: "judgeDeadline",
      title: (
        <div className="w-full flex justify-center">
          <p>اتمام مهلت بررسی قبض</p>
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
      name: "history",
      title: (
        <div className="w-full flex justify-center">
          <p>تاریخچه</p>
        </div>
      )
    },
    {
      name: "view",
      title: (
        <div className="w-full flex justify-center">
          <p>مشاهده</p>
        </div>
      ),
    },
  ];
  const tableColumns1 = [
    {
      name: 'title',
      title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>وضعیت</p></div>,
    },
    {
      name: 'date',
      title: <div className='w-full flex justify-center'><p className='text-[18px] text-center font-IRANYekanExtra'>آخرین تاریخ به‌روزرسانی</p></div>,
    },
    // {
    //   name: 'status',
    //   title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>وضعیت</p></div>,
    // },
    // {
    //   name: 'Operation',
    //   title: <div className='w-full flex justify-end pl-7'><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
    // },

  ];
  const handleDownloadExcel = () => {
    console.log("Download Excel with filters:", {
      jobType: selectedJobType,
      licenseType: selectedLicenseType,
      fromDate,
      toDate,
      provinceKey,
      provinceName,
    });
    // بعداً می‌توانی یک endpoint برای خروجی اکسل بسازی و همین payload را به آن بدهی
  };
  const exportUrl = useMemo(() => {
    return (
      "setad/AllMoteghazis" +
      "?ostanCode=" + (provinceKey || "") +
      "&search=" + (searchText || "") +
      "&shahrestanCode=" + (selectedCity?.id || 0) +
      "&karyabiType=" + (selectedJobType?.id || 0) +
      "&requestTypeId=" + (selectedLicenseType?.id || 0) +
      "&noeShakhsCo=" + (activeTab == "legal" ? 1 : activeTab == "real" ? 2 : 0) +
      "&vaziatCo=" + (selectedLast?.id || 0) +
      "&startDate=" + (fromDate || "") +
      "&endDate=" + (toDate || "") +
      "&pageNumber=" + 1 +
      "&pageSize=" + 100000
    );
  }, [
    provinceKey, activeTab, searchText, selectedJobType, selectedLicenseType, selectedLast, fromDate, toDate, page, row
  ]);


  const getTableData =async (id) => {
    try {
      setShow(true)
      const response = await axiosReq("his/GetHisByIdm?pageNumber=" + page2 + "&pageSize=" + row2 + "&vaziatCode=" + "" + "&startDate=" + "" + "&endDate=" + "" + "&id=" + id, "get");
      console.log("Response from getNotificationData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {

        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          title: u.vaziatName,
          date:<div className="justify-center flex"> {moment(u.dateIns).locale("fa").format("jYYYY/jMM/jDD")}</div>,
          // status: u.info,
          // vaziatCo: u.vaziatCo,
        }));

        setTableData(mapped);
        setCount2(response?.data?.data?.count)
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
    finally {
    }
  }

  useEffect(() => {
  if (!selectedId) return;

  getTableData(selectedId);
}, [page2, row2]);
  return (
    <div className="w-full pt-[32px] pb-[40px] border-t mt-10 border-dGray">
      <div className="w-full bg-white rounded-[15px] pt-[24px] pb-[32px] px-[24px]">
        {/* تب‌ها */}
        <div className="w-full flex justify-center mb-8 gap-2">
          <button
            type="button"
            onClick={() => { setActiveTab("real"); setPage(1) }}
            className={`px-10 h-[44px] rounded-[8px] font-IRANYekanExtra text-[15px] transition-colors ${activeTab === "real"
              ? "bg-mainBlue text-white"
              : "bg-[#E5E5E5] text-black"
              }`}
          >
            شخص حقیقی
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("legal"); setPage(1) }}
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
          <div className="flex gap-2">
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
            <div className="w-[400px]">
              <MainInput2
                label="آخرین وضعیت"
                listBox
                listItems={lastResData}
                listBoxHolder="آخرین وضعیت"
                onChange={(v) => {
                  setSelectedLast(v);
                  setPage(1);
                }}
              />
            </div>
            {/* <div className="w-[180px]">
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
            </div> */}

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
      {show && (
        <MainModal
          title={"تاریخچه"}
          big={true}
          setShowModal={setShow}
          text={
            <MainTable2
              data={tableData}
              columns={tableColumns1}
              count={count2}
              page={page2}
              setPage={setPage2}
              row={row2}
              setRow={setRow2}
              loading={loading}
            />
          }
        />
      )}


      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={columns}
              fileName="گزارش کل متقاضیان.xlsx"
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
                  licenseType: x.requestType
                  ,
                  regDateApplicant: x.applicantDate,
                  regDateLastStatus: x.lastStatusDate,
                  status: x.status
                  ,
                  docsDeadline: x.docsDeadline
                  ,
                  judgeDeadline: x.judgeDeadline
                  ,
                  oldAgency: x.oldAgency

                }))
              }
            />
          }
        />

      )}
    </div>
  );
};

export default DetailBox3;
