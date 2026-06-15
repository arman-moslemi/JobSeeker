import Analysis from "../../../assets/icons/UserIcon/Analysis";
import {
  ProvincialHeadDashboardMainBox, MainButton, ProvencialInternalChart, RequestTypeCard,
  MainModal, MainCheckBox
} from "../../../components";
import { useState, useEffect, useMemo } from "react";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import Cookies from "universal-cookie";
import ExportExcel from "../../../components/Setad/ExcelExportModal";


const cards = [
  {
    id: 1,
    title: "درخواست‌های در انتظار بررسی اولیه و بارگذاری گزارش ارزیابی و تعیین زمان جلسه و ارسال دعوتنامه",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "initialReview",
  },
  {
    id: 2,
    title: "درخواست‌های رفع نقص شده و نیاز به بررسی مجدد و تعیین زمان جلسه",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "defectReReview",
  },
  {
    id: 3,
    title: "درخواست‌های در انتظار بارگذاری صورتجلسه و ابلاغ نتیجه جلسه هیئت استانی به متقاضی",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "sessionMinutesUpload",
  },
  {
    id: 4,
    title: "درخواست‌های در انتظار صحت‌سنجی قبض مالیاتی و بررسی کارشناس",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "taxReceiptVerification",
  },
  {
    id: 5,
    title: "درخواست‌های در انتظار بررسی اطلاعات مکان کاریابی و بررسی کارشناس",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "workplaceInfoReview",
  },
  {
    id: 6,
    title: "نتیجه ارزیابی سازمان بنادر",
    countLabel: "تعداد پرونده",
    count: 25,
    to: "seaInfoReview",
  },
  {
    id: 7,
    title: "نتایج ارزیابی حراست",
    countLabel: "تعداد مجوزها",
    count: 25,
    to: "securityEvaluationResults",
  },
  {
    id: 8,
    title: 'مجوزهای صادر شده',
    countLabel: "تعداد مجوزها",
    count: 25,
    to: "issuedLicenses",
  },
];
const roleOptions = [
  { id: "Expert", name: "مدیر کل تعاون،کار و رفاه اجتماعی استان" },
  { id: "ExpertOstan", name: "کارشناس استان" },
  { id: "HerasatOstani", name: "حراست استان" },
  { id: "Daryaie", name: "سازمان بنادر استانی" },
];
const columnOptions = [
  {
    label: "تعداد کل درخواست‌های کاریابی داخلی",
    value: "total_internal_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی فیزیکی",
    value: "physical_agency_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی دریایی",
    value: "marine_agency_requests",
  },
  {
    label: "تعداد درخواست‌های کاریابی الکترونیکی",
    value: "electronic_agency_requests",
  },


  {
    label: "تعداد درخواست‌های در انتظار بررسی اولیه مدارک",
    value: "pending_initial_document_review_requests",
  },
  {
    label: "تعداد درخواست‌های اعلام نقص شده",
    value: "deficient_requests",
  },
  {
    label: "تعداد درخواست‌های در انتظار بررسی قبض مالیاتی",
    value: "pending_tax_receipt_check_requests",
  },
];
const ProvincialInternalRecruitmentDashboard = ({ isDakheli, mainRole }) => {
  const [reportModal, setReportModal] = useState(false);
  const [selectedCols, setSelectedCols] = useState([]);
  const [provincesResData, setProvincesResData] = useState(null);
  const [cityResData, setCityResData] = useState(null);
  const roles = roleOptions;
  const [data, setData] = useState(true);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState([]);
  const [requests, setRequests] = useState([]);
  const [excelOpen, setExcelOpen] = useState(false);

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
            name: "type",
            title: (
                <div className="w-full flex justify-start">
                    <p>نوع</p>
                </div>
            ),
        },
        {
            name: "sodoor",
            title: (
                <div className="w-full flex justify-start">
                    <p>صدور</p>
                </div>
            ),
        },
        {
            name: "tamdid",
            title: (
                <div className="w-full flex justify-start">
                    <p>تمدید</p>
                </div>
            ),
        },
        {
            name: "ebtal",
            title: (
                <div className="w-full flex justify-start">
                    <p>ابطال</p>
                </div>
            ),
        },
        {
            name: "laghv",
            title: (
                <div className="w-full flex justify-center">
                    <p>لغو</p>
                </div>
            ),
        }
    ];
  const [filters, setFilters] = useState({
    fromDate: "",
    toDate: "",
    city: "",
    province: "",
    role: "",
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
      const response = await axiosReq("expert/GetRequestsChart?shahr=" + filters.city + "&ostanCode=" + filters.province + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&isDakheli=" + isDakheli, "get");
      console.log("Response from getTableData API:");
      console.log(response?.data?.data)

      if (response?.status === 200 || response?.status === 204) {
        const list = response?.data?.data ?? [];
        setData(list);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    }
    finally {
      setTableLoading(false);
    }
  };

  const getProvincesList = async () => {
    if (provincesResData) return;
    try {
      const res = await axiosReq("baseInfo/GetAllOstans", "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.code, name: item.name })
        });
        setProvincesResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  const getCityList = async (provinceId) => {
    try {
      const res = await axiosReq(`baseInfo/GetCitiesByOstan/${provinceId}`, "get");
      if (res?.status === 200 || res?.status === 204) {
        const result = res.data.data.map(item => ({
          id: item.code,
          name: item.name,
        }));
        setCityResData(result);
      }
    } catch (err) {
      console.error("❌ Error fetching user cities:", err);
    }
  };

  // const getRoles = async () => {

  //   try {
  //     const cookies = new Cookies();

  //     const res = await axiosReq("expert/GetRoles", "get");

  //     console.log("✅ GetRoles list (res.data.data):", res.data?.data);
  //     if ((res?.status === 200 || res?.status === 204)) {
  //       const list = res.data?.data || [];
  //       setRoles(
  //         list.map((r) => ({
  //           id: r.roleId,
  //           name: r.roleName,
  //         }))
  //       );
  //       // setRoles(res.data.roleName);
  //     } else {
  //       console.warn("Unexpected API structure:", res);
  //     }
  //   } catch (err) {
  //     console.error("❌ Error fetching alerts:", err);
  //   }
  // }

  const getRequestStatus = async () => {
    try {
      setLoading(true);
      const res = await axiosReq("expert/GetRequestStatusCount?isDakheli=" + isDakheli + "&ostanCode=" + filters.province + "&role=" + filters.role, "get");
      console.log("Response from getRequestStatus API:");
      console.log(res?.data?.data)
      if (res?.status === 200 || res?.status === 204) {
        setRequests(res?.data?.data || []);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTableData();
  }, [filters.fromDate, filters.toDate, filters.city, filters.province, filters.role, isDakheli]);

  useEffect(() => {
    getProvincesList();
    const cookies = new Cookies();
    const ostanCode = cookies.get("ostanCode");
    getCityList(ostanCode);
    // getRoles();
    getRequestStatus();
    console.log("isDakheli");
    console.log(isDakheli);
  }, [isDakheli, filters.province, filters.role]);
  const exportUrl = useMemo(() => {
        return (
            // "expert/GetExpertDashboardChart?shahrestan=" + filters.city +
            "expert/GetRequestsChart?shahr=" + filters.city + "&ostanCode=" + filters.province + "&startDate=" +
             filters.fromDate + "&endDate=" + filters.toDate + 
           "&pageNumber=" + 1 +
            "&pageSize=" + 100000+
             "&isDakheli=" + isDakheli
        );
    }, [
        filters.city, filters.province,
        filters.fromDate, filters.toDate, isDakheli

    ]);

  return (
    <div className="w-full pt-[32px] px-[23px]">
      {tableLoading ?
        <div className='w-full flex justify-center mt-7'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
        :
        isDakheli ?
          <div className="w-full mt-2">
            <ProvincialHeadDashboardMainBox
              icon={< Analysis width={
                24
              }
                bold={
                  3
                }
                color={
                  "#F6AE2D"
                } />}
              title={'گزارش نموداری کاریابی‌‌های داخلی'}
              buttonComponent={< MainButton label="گزارش‌گیری" icon={< Analysis color={
                "#86BBD8"
              } />
              } onClick={() => setExcelOpen(true)} />}
              mainComponent={< ProvencialInternalChart updateFilter={updateFilter} cityResData={cityResData} provincesResData={provincesResData} roles={roles} filterss={filters} data={data} mainRole={mainRole} />} />
          </div>
          :
          <div className="w-full mt-2">
            <ProvincialHeadDashboardMainBox
              icon={< Analysis width={
                24
              }
                bold={
                  3
                }
                color={
                  "#F6AE2D"
                } />}
              title={'گزارش نموداری کاریابی‌‌های خارجی'}
              buttonComponent={< MainButton onClick={() => setExcelOpen(true)} label="گزارش‌گیری" icon={< Analysis color={
                "#86BBD8"
              } />
              }  />}
              mainComponent={< ProvencialInternalChart updateFilter={updateFilter} cityResData={cityResData} provincesResData={provincesResData} roles={roles} filterss={filters} data={data} mainRole={mainRole} />} />
          </div>
      }
      {reportModal && (
        <MainModal
          title="گزارش‌گیری"
          big={true}
          setShowModal={setReportModal}
          text={

            <MainCheckBox
              options={columnOptions}
              selectedValues={selectedCols}
              onChange={setSelectedCols}
              column={false}
            />
          }
          modalButton={
            <div className="w-full flex justify-center gap-3 mt-6">

              <button
                onClick={() => setReportModal(false)}
                className="px-[23px] h-[48px] rounded-[5px] border-none flex justify-center items-center"
              >
                <p className="text-[16px] text-black font-IRANYekanMedium">
                  انصراف
                </p>
              </button>


              <button

                className="px-[23px] h-[48px] bg-mainOrange rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center"
              >
                <p className="text-[16px] text-white font-IRANYekanExtra">
                  دریافت گزارش
                </p>
              </button>
            </div>
          }
        />
      )}
      {mainRole === "admin" && (!filters.role || !filters.province) ? null : !tableLoading && loading ?
        <div className='w-full flex justify-center mt-7'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
        :

        <div className="grid grid-cols-2 md:grid-cols-1 gap-5 mt-5">
          {requests.map((card, index) => (
            <RequestTypeCard mainRole={mainRole} ostanCode={filters.province} key={index} {...card} />
          ))}
        </div>
      }
  {excelOpen && (
                <MainModal
                    mid
                    setShowModal={setExcelOpen}
                    title="انتخاب ستون‌های خروجی اکسل"
                    text={
                        <ExportExcel
                            apiUrl={exportUrl}
                            columns={columns}
                            fileName="گزارش .xlsx"
                            onClose={() => setExcelOpen(false)}
                            mapData={(apiData) =>
                                apiData.map((x, idx) => ({
                                    row: idx + 1,
                                    id: x.row ?? idx,
                                    // karyabiTypeId: x.karyabiTypeId,
                                    type: x.type,
                                    total: x.total,
                                    sodoor: x.sodoor,
                                    tamdid: x.tamdid,
                                    ebtal: x.ebtal,
                                    laghv: x.laghv
                                }))
                            }
                        />
                    }
                />

            )}
    </div>
  )
}

export default ProvincialInternalRecruitmentDashboard;