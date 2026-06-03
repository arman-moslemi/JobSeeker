import { MainInput2, MainTable2, MainButton, MainModal } from "../../../components";
import Date from "../../../assets/icons/UserIcon/Date";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { useRef, useState, useEffect, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import ExportExcel from "../../../components/Setad/ExcelExportModal";



const requestTypeConfig = {
  initialReview: {
    pageTitle:
      "درخواست‌های در انتظار بررسی اولیه و بارگذاری گزارش ارزیابی و تعیین زمان جلسه و ارسال دعوتنامه",
  },
  defectFixedReReview: {
    pageTitle:
      "درخواست‌های رفع نقص شده و نیاز به بررسی مجدد و تعیین زمان جلسه",
  },
  sessionMinutesUpload: {
    pageTitle:
      "درخواست‌های در انتظار بارگذاری صورتجلسه و ابلاغ نتیجه جلسه هیئت استانی به متقاضی",
  },
  taxReceiptVerification: {
    pageTitle:
      "درخواست‌های در انتظار صحت‌سنجی قبض مالیاتی و بررسی کارشناس",
  },
  workplaceInfoReview: {
    pageTitle:
      "درخواست‌های در انتظار بررسی اطلاعات مکان کاریابی و بررسی کارشناس",
  },
  securityEvaluationResults: {
    pageTitle: "نتایج ارزیابی حراست",
  },
  issuedLicenses: {
    pageTitle: "مجوزهای صادر شده",
  },
};

const list1 = [
  {
    id: 1,
    name: 'صدور'
  }, {
    id: 2,
    name: 'تمدید'
  }, {
    id: 3,
    name: 'ابطال'
  }, {
    id: 4,
    name: 'تعلیق'
  }, {
    id: 5,
    name: 'لغو داوطلبانه'
  }, {
    id: 6,
    name: 'ابطال'
  }, {
    id: 7,
    name: 'انتقال مجوز'
  }, {
    id: 8,
    name: 'ایجاد دفتر نمایندگی'
  }, {
    id: 9,
    name: 'تغییر مدیرفنی'
  }
]
const list2 = [
  {
    id: 1,
    name: 'الکترونیکی'
  }, {
    id: 2,
    name: 'دریایی'
  }, {
    id: 3,
    name: 'فیزیکی'
  }
]
const list3 = [
  {
    id: 1,
    name: 'حقیقی'
  }, {
    id: 2,
    name: 'حقوقی'
  }
]

const list4 = [
  {
    id: 1,
    name: 'در انتظار بررسی اولیه'
  }, {
    id: 2,
    name: 'اعلام نقص شده'
  }, {
    id: 3,
    name: 'در انتظار برگزاری جلسه'
  }, {
    id: 4,
    name: 'اعلام وضعیت نهایی'
  }
];

const baseColumns = [
  { name: "row", title: <div className="w-full flex justify-start"><p>ردیف</p></div> },
  { name: "fullName", title: <div className="w-full flex justify-start"><p>نام و نام خانوادگی</p></div> },
  { name: "trackingCode", title: <div className="w-full flex justify-center"><p>کد رهگیری</p></div> },
  { name: "employmentType", title: <div className="w-full flex justify-center"><p>نوع کاریابی</p></div> },
  { name: "requestType", title: <div className="w-full flex justify-center"><p>نوع درخواست</p></div> },
  { name: "personType", title: <div className="w-full flex justify-center"><p>نوع شخص</p></div> },
  { name: "nationalCode", title: <div className="w-full flex justify-center"><p>کدملی</p></div> },
  { name: "agencyName", title: <div className="w-full flex justify-center"><p>نام کاریابی</p></div> },
  { name: "city", title: <div className="w-full flex justify-center"><p>شهرستان</p></div> },
  { name: "lastChangeDate", title: <div className="w-full flex justify-center"><p>تاریخ آخرین تغییر</p></div> },
  // این ستون را اینجا نگه می‌داریم تا در فیلتر بررسی شود
  {
    name: "remainingTime",
    title: (
      <div className="w-full flex justify-center">
        <p>مهلت باقیمانده</p>
      </div>
    )
  },
  { name: "operation", title: <div className="w-full flex justify-center"><p>مشاهده</p></div> }
];


const baseRows = [
  {
    id: 1,
    fullName: "علی الهیاری",
    trackingCode: "۱۲۵۶۹۸۴۵۶۵۶",
    employmentType: "فیزیکی",
    requestType: "صدور",
    personType: "حقیقی",
    nationalCode: "۰۰۲۰۳۶۹۸۵۲",
    agencyNameLine1: "فراپویش نماد",
    agencyNameLine2: "تهرانیان",
    city: "تهران",
    lastChangeDate: "1404/05/03",
    remainingTime: "۲ روز",
  },
  {
    id: 2,
    fullName: "زهرا محمدی",
    trackingCode: "۹۸۷۴۵۲۱۰۳۳",
    employmentType: "الکترونیکی",
    requestType: "تمدید",
    personType: "حقیقی",
    nationalCode: "۰۰۵۷۸۹۶۵۴۲",
    agencyNameLine1: "توسعه هوشمند",
    agencyNameLine2: "ورنا ایرانیان",
    city: "اصفهان",
    lastChangeDate: "1404/04/28",
    remainingTime: "---",
  },
  {
    id: 3,
    fullName: "مهدی رضایی",
    trackingCode: "۷۴۵۶۱۲۳۹۸۰",
    employmentType: "فیزیکی",
    requestType: "ابطال",
    personType: "حقوقی",
    nationalCode: "۱۴۰۰۵۶۳۲۱۴",
    agencyNameLine1: "رهپویان",
    agencyNameLine2: "ایرانیان",
    city: "مشهد",
    lastChangeDate: "1404/05/01",
    remainingTime: "---",
  },
];

const ProvencialInternalInitialReview = ({ isDakheli, mainRole }) => {
  const { requestType } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const statusTitle = location.state?.statusTitle;
  const [requestTypeResData, setRequestTypeResData] = useState(null);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  // const [requestStatusResData, setRequestStatusResData] = useState(null);
  // const [personTypeResData, setPersonTypeResData] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);
  const [excelOpen, setExcelOpen] = useState(false);

  const [filters, setFilters] = useState({
    requestType: 0,
    employmentType: 0,
    fromDate: "",
    toDate: "",
    noeShakhsCo: 0,
    search: "",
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
      const response = await axiosReq("expert/GetKaryabiListByStatus?pageNumber=" + page + "&pageSize=" + row + "&karyabiTypeCo=" + filters.employmentType + "&vaziatCode=" + requestType + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&reqType=" + filters.requestType + "&noeShakhsCo=" + filters.noeShakhsCo + "&search=" + filters.search, "get");
      console.log("Response from getTableData API:");
      console.log(response?.data?.data?.data)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response.data?.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          row: (page - 1) * row + index + 1,
          fullName: u.fullName,
          trackingCode: u.rahgiriCo,
          employmentType: u.karyabiType,
          requestType: u.requestType,
          personType: u.noeShakhsId === 1 ? "حقیقی" : u.noeShakhsId === 2 ? "حقوقی" : "",
          nationalCode: u.nationalCode,
          agencyName: u.karyabiName,
          city: u.shahrestanName,
          lastChangeDate: u.lastModifiedDate,
          remainingTime: u.leftDays,
          operation: u.idm,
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

  const getRequestTypeList = async () => {
    if (requestTypeResData) return;
    try {
      const res = await axiosReq("baseInfo/GetRequestTypes", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.id, name: item.title })
        });
        setRequestTypeResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };
  const getEmploymentTypeList = async () => {
    if (employmentTypeResData) return;
    try {
      const res = await axiosReq("baseInfo/GetKaryabiTypes", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.id, name: item.karyabiType })
        });
        setEmploymentTypeResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };
  // const getRequestStatusList = async (employmentTypeId) => {
  //   if (!employmentTypeId) return;
  //   try {
  //     const res = await axiosReq(`baseInfo/GetVaziat/${employmentTypeId}`, "get");
  //     if ((res?.status === 200 || res?.status === 204)) {
  //       var prov = [];
  //       res.data.data.forEach(item => {

  //         prov.push({ id: item.code, name: item.desc1 })
  //       });
  //       setRequestStatusResData(prov);
  //       console.log(res.data.data);
  //     } else {
  //       console.warn("Unexpected API structure:", res);
  //     }
  //   } catch (err) {
  //     console.error("❌ Error fetching alerts:", err);
  //   }
  // };

  useEffect(() => {
    getTableData();
  }, [page, row, filters.employmentType, filters.requestStatus, filters.fromDate, filters.toDate, filters.requestType, filters.search, filters.noeShakhsCo]);

  useEffect(() => {
    getRequestTypeList();
    getEmploymentTypeList();
  }, []);


  const tableColumns1 = useMemo(() => {
    const allowed = ["D010", "D035", "D070", "D052", "K010", "K070", "K052", "K060"];
    if (!allowed.includes(requestType)) {
      return baseColumns.filter(col => col.name !== "remainingTime");
    }
    return baseColumns;
  }, [requestType]);

  const tableData1 = tableData.map((row) => {
    const isDanger = row.remainingTime === 1 || row.remainingTime === 0;

    const textClass = isDanger ? "text-darkRed" : "";

    return {
      row: (
        <div className="w-full flex justify-start">
          <p className={textClass}>{row.row}</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p className={textClass}>{row.fullName}</p>
        </div>
      ),
      trackingCode: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.trackingCode}</p>
        </div>
      ),
      employmentType: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.employmentType}</p>
        </div>
      ),
      requestType: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.requestType}</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.personType}</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.nationalCode}</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex flex-col items-center">
          <p className={textClass}>{row.agencyName}</p>
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.city}</p>
        </div>
      ),
      lastChangeDate: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.lastChangeDate}</p>
        </div>
      ),
      remainingTime: (
        <div className="w-full flex justify-center">
          <p className={textClass}>{row.remainingTime} روز</p>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center">
          <button
            onClick={() =>
              navigate(
                `${mainRole === "security"
                  ? "/security"
                  : mainRole === "daryayi"
                    ? "/daryayi"
                    : mainRole === "admin"
                      ? "/admin"
                      : "/provincial"}/request/${requestType}/${row.operation}`
              )
            }
            className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center"
          >
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    };
  });

  const exportUrl = useMemo(() => {
    return (
      "expert/GetKaryabiListByStatus?karyabiTypeCo=" + filters.employmentType +
      "&vaziatCode=" + requestType +
      "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate +
      "&reqType=" + filters.requestType + "&noeShakhsCo=" + filters.noeShakhsCo +
      "&search=" + filters.search +
      "&pageNumber=" + 1 +
      "&pageSize=" + 100000
    );
  }, [
    filters.employmentType, filters.requestStatus,
    filters.fromDate, filters.toDate, filters.requestType,
    filters.search, filters.noeShakhsCo,
    page,
    row,
  ]);
  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[30px] pb-[70px]">
        <div className="flex flex-col-reverse justify-between items-end mb-4">
          <div className="w-full flex justify-start mt-3">
            <div className="w-[50%] e1440:w-[100%]">
              <MainInput2
                label={'جستجو'}
                holder={'جستجو بر اساس نام و نام خانوادگی متقاضی و کدملی و نام کاریابی و ..'}
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
              />
            </div>
          </div>
          <div className="w-full flex justify-between" >
            <p className="font-IRANYekanExtra text-lg">{statusTitle}</p>
            <div>
              < MainButton label="گزارش‌گیری" icon={< Analysis color={"#86BBD8"} />} 
                            onClick={() => setExcelOpen(true)} 
              />
            </div>
          </div>
        </div>
        <div className="w-full grid grid-cols-5 e1440:grid-cols-3 md:grid-cols-2 xs:grid-cols-1 gap-2 ">
          <div className="col-span-1 ">
            <MainInput2
              label={'نوع درخواست'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={requestTypeResData}
              value={requestTypeResData?.find(x => x.id === filters.requestType)}
              onChange={(item) => updateFilter('requestType', item.id)}
            />
          </div>
          <div className="col-span-1 ">
            <MainInput2
              label={'نوع کاریابی'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={employmentTypeResData}
              value={employmentTypeResData?.find(x => x.id === filters.employmentType)}
              onChange={(item) => updateFilter('employmentType', item.id)}
            />
          </div>
          {/* <div className="col-span-1 ">
            <MainInput2
              label={'وضعیت درخواست'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={requestStatusResData}
              disable={!filters.employmentType}
              value={requestStatusResData?.find(x => x.id === filters.requestStatus)}
              onChange={(item) => updateFilter('requestStatus', item.id)}
            />
          </div> */}
          <div className="col-span-1 ">
            <MainInput2
              label={'نوع شخص'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={list3}
              value={list3?.find(x => x.id === filters.noeShakhsCo)}
              onChange={(item) => updateFilter('noeShakhsCo', item.id)}

            />
          </div>
          <div className="col-span-1 ">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={'از تاریخ '}
              value={filters.fromDate}
              onChange={(val) => updateFilter('fromDate', val)}
            />
          </div>
          <div className="col-span-1 ">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={'تا تاریخ '}
              value={filters.toDate}
              onChange={(val) => updateFilter('toDate', val)}
            />
          </div>
        </div>
        <div className='w-full mt-6'>
          {tableLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :
            <MainTable2 data={tableData1} columns={tableColumns1} count={count}
              page={page}
              setPage={setPage}
              row={row}
              setRow={setRow} />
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
              columns={tableColumns1}
              fileName="درخواستها.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((u, idx) => ({
                  row: idx + 1,
                  fullName: u.fullName,
                  trackingCode: u.rahgiriCo,
                  employmentType: u.karyabiType,
                  requestType: u.requestType,
                  personType: u.noeShakhsId === 1 ? "حقیقی" : u.noeShakhsId === 2 ? "حقوقی" : "",
                  nationalCode: u.nationalCode,
                  agencyName: u.karyabiName,
                  city: u.shahrestanName,
                  lastChangeDate: u.lastModifiedDate,
                  remainingTime: u.leftDays,
                  operation: u.idm,
                }))
              }
            />
          }
        />

      )}
    </div>
  )
}

export default ProvencialInternalInitialReview;