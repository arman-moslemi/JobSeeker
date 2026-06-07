
import React, { useState, useMemo, useEffect } from "react";
import { axiosReq } from "../../commons/axiosReq";
import {
  MainHeader,
  LoginNavbar,
  BottomBox,
  MainInput2,
  MainTable2,
  MainModal,
  MainButton,
} from "../../components";
import ExportExcel from "../../components/Setad/ExcelExportModal";
import Analysis from "../../assets/icons/UserIcon/Analysis";


const statusOptions = [
  { id: 1, name: "فعال" },
  { id: 2, name: "تعلیق شده" },
  { id: 3, name: "ابطال شده" },
];

const personTypeList = [
  { id: 1, name: "حقوقی" },
  { id: 2, name: "حقیقی" },

];


const allAgenciesMock = [
  {
    id: 1,
    agencyName: "توسعه هوشمند ورنا ایرانیان",
    province: "تهران",
    county: "تهران",
    jobType: "کاریابی داخلی-الکترونیکی",
    personType: "حقوقی",
    nationalId: "14001234567",
    status: "active",
    issueDate: "1402/01/20",
    expireDate: "1405/01/20",
    address: "تهران، خیابان ولیعصر، کوچه ۱۰، پلاک ۸",
    phone: "021-12345678",
    website: "www.verna-job.ir",
    managerName: "علی حاتمی",
  },
  {
    id: 2,
    agencyName: "رهپویان کار پارس",
    province: "فارس",
    county: "شیراز",
    jobType: "کاریابی داخلی-فیزیکی",
    personType: "حقیقی",
    nationalId: "0087654321",
    status: "suspended",
    issueDate: "1401/06/05",
    expireDate: "1404/06/05",
    address: "شیراز، بلوار معالی‌آباد، خیابان ۱۲",
    phone: "071-33221100",
    website: "www.parsjob.ir",
    managerName: "مریم رضایی",
  },
  {
    id: 3,
    agencyName: "کارآفرینان شمال",
    province: "مازندران",
    county: "ساری",
    jobType: "کاریابی داخلی-دریایی",
    personType: "حقوقی",
    nationalId: "14005553331",
    status: "revoked",
    issueDate: "1400/03/10",
    expireDate: "1403/03/10",
    address: "ساری، میدان امام، خیابان فرهنگ",
    phone: "011-33445566",
    website: "www.northjob.ir",
    managerName: "حسین احمدی",
  },
];


const tableColumns = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start text-center">
        <p>ردیف</p>
      </div>
    ),
  },
  {
    name: "agencyName",
    title: (
      <div className="w-full flex justify-start text-center">
        <p>نام کاریابی</p>
      </div>
    ),
  },
  {
    name: "province",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>استان</p>
      </div>
    ),
  },
  {
    name: "county",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>شهرستان</p>
      </div>
    ),
  },
  {
    name: "jobType",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>نوع کاریابی</p>
      </div>
    ),
  },
  {
    name: "personType",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>نوع شخصیت</p>
      </div>
    ),
  },
  // {
  //   name: "nationalId",
  //   title: (
  //     <div className="w-full flex justify-center">
  //       <p>شناسه/کد ملی</p>
  //     </div>
  //   ),
  // },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>وضعیت</p>
      </div>
    ),
  },
  {
    name: "issueDate",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>تاریخ صدور/دریافت مجوز</p>
      </div>
    ),
  },
  {
    name: "expireDate",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>تاریخ اعتبار مجوز</p>
      </div>
    ),
  },
  {
    name: "address",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>آدرس</p>
      </div>
    ),
  },
  {
    name: "phone",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>تلفن</p>
      </div>
    ),
  },
  {
    name: "website",
    title: (
      <div className="w-full flex justify-center text-center">
        <p>وب‌سایت</p>
      </div>
    ),
  },
];

const KaryabiList = () => {

  const [statusFilter, setStatusFilter] = useState(statusOptions[0]);

  const [selectedProvince, setSelectedProvince] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);
  const [provincesResData, setProvincesResData] = useState(null);
  const [cityResData, setCityResData] = useState(null);
  const [excelOpen, setExcelOpen] = useState(false);

  const [filters, setFilters] = useState({
    provinces: 0,
    city: 0,
    status: 0,
    employmentType: 0,
    search: "",
    noeShakhsCo: 0,
  });
  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };


  useEffect(() => {
    getTableData();
  }, [page, row, filters.status, filters.employmentType, filters.noeShakhsCo, filters.provinces, filters.city, filters.search]);

  useEffect(() => {
    getEmploymentTypeList();
    getProvincesList();
  }, []);

  const getTableData = async () => {
    setTableLoading(true);
    try {
      var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
      const response = await axiosReq("request/GetAuthorizedList?pageNumber=" + page + "&pageSize=" + row + "&statusId=" + filters.status + "&karyabiTypeCo=" + filters.employmentType + "&noeShakhsCo=" + filters.noeShakhsCo + "&provineCode=" + filters.provinces + "&cityCode=" + filters.city || 0 + "&search=" + filters.search, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response?.data?.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          row: index + 1,
          agencyName: u.karyabiName,
          province: u.province,
          county: u.city,
          jobType: u.karyabiType,
          personType: u.noeShakhs,
          status: u.statusId,
          issueDate: u.dateIns,
          expireDate: u.dateEx,
          address: u.address,
          phone: u.phone,
          website: u.website,
        }));

        setTableData(mapped);
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
    finally {
      setTableLoading(false);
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


  const handleStatusChange = (option) => {
    setStatusFilter(option);
  };


  const handleProvinceChange = (option) => {
    setSelectedProvince(option);
    setSelectedCounty(null);
  };

  const handleCountyChange = (option) => {
    setSelectedCounty(option);
  };




  const tableData2 = tableData.map((item, index) => ({
    row: (
      <div className="w-full flex justify-start text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{(page - 1) * row + index + 1}</p>
      </div>
    ),
    agencyName: (
      <div className="w-full flex justify-start text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.agencyName}</p>
      </div>
    ),
    province: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.province}</p>
      </div>
    ),
    county: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.county}</p>
      </div>
    ),
    jobType: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.jobType}</p>
      </div>
    ),
    personType: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.personType}</p>
      </div>
    ),
    // nationalId: (
    //   <div className="w-full flex justify-center">
    //     <p className="text-[14px] font-IRANYekanMedium">{item.nationalId}</p>
    //   </div>
    // ),
    status: (
      <div className="w-full flex justify-center">
        <span
          className={`px-3 w-[72px] h-[26px] rounded-full flex text-center items-center justify-center text-[10px] font-IRANYekanMedium text-white
          ${item.status === 1
              ? "bg-mainGreen"
              : item.status === 2
                ? "bg-mainYellow"
                : "bg-darkRed"
            }`}
        >
          {item.status === 1
            ? "فعال"
            : item.status === 2
              ? "تعلیق شده"
              : "ابطال شده"}
        </span>
      </div>
    ),
    issueDate: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.issueDate}</p>
      </div>
    ),
    expireDate: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.expireDate}</p>
      </div>
    ),
    address: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.address}</p>
      </div>
    ),
    phone: (
      <div className="w-full flex justify-center text-center">
        <p className="text-[14px] font-IRANYekanMedium text-center">{item.phone}</p>
      </div>
    ),
    website: (
      <div className="w-full flex justify-center text-center">
        {item?.website?.trim() ? (
          <a
            href={
              item.website.trim().startsWith("http")
                ? item.website.trim()
                : `https://${item.website.trim()}`
            }
            target="_blank"
            rel="noreferrer"
            className="text-[13px] font-IRANYekanMedium text-mainBlue underline"
          >
            {item.website}
          </a>
        ) : <p className="text-[14px] font-IRANYekanMedium text-center">---</p>}
      </div>
    ),
  }));

  const exportUrl = useMemo(() => {
    return (
      "request/GetAuthorizedList?pageNumber=" + 1 +
      "&pageSize=" + 100000 + "&statusId=" + filters.status + "&karyabiTypeCo=" + filters.employmentType +
      "&noeShakhsCo=" + filters.noeShakhsCo + "&provineCode=" + filters.provinces +
      "&cityCode=" + filters.city || 0 + "&search=" + filters.search

    );
  }, [
    filters.status, filters.employmentType, filters.noeShakhsCo, filters.provinces, filters.city, filters.search
  ]);

  return (
    <>
      <MainHeader />
      <div className="c550:hidden">
        <LoginNavbar />
      </div>

      <div className="px-[25px] mb-4 py-[25px] w-[90%] mx-auto bg-white rounded-[10px]">

        <p className="text-[20px] font-IRANYekanExtra mb-5">
          فهرست کاریابی‌های مجاز
        </p>


        <div className="grid grid-cols-5 gap-3 mb-6">
          <div className="w-[220px]">
            <MainButton
              label="دانلود خروجی اکسل"
              icon={<Analysis />}
              onClick={() => setExcelOpen(true)} />

          </div>
          <div className="col-span-5">
            <MainInput2
              label={"جستجو بر اساس نام کاریابی و یا نام مدیر کاریابی"}
              holder={"مثلاً توسعه هوشمند ورنا ایرانیان یا علی حاتمی"}
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"وضعیت کاریابی"}
              listBox={true}
              listItems={statusOptions}
              listBoxHolder={'انتخاب کنید'}
              value={statusOptions?.find(x => x.id === filters.status)}
              onChange={(item) => {
                updateFilter('status', item.id);
                // updateFilter('requestStatus', null);
                // setRequestStatusResData(null);
                // getRequestStatusList(item.id);
              }}
            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"نوع شخصیت"}
              listBox={true}
              listItems={personTypeList}
              listBoxHolder={'انتخاب کنید'}
              value={personTypeList?.find(x => x.id === filters.noeShakhsCo)}
              onChange={(item) => {
                updateFilter('noeShakhsCo', item.id);
                // updateFilter('requestStatus', null);
                // setRequestStatusResData(null);
                // getRequestStatusList(item.id);
              }}
            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"نوع کاریابی"}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={employmentTypeResData}
              value={employmentTypeResData?.find(x => x.id === filters.employmentType)}
              onChange={(item) => {
                updateFilter('employmentType', item.id);
                // updateFilter('requestStatus', null);
                // setRequestStatusResData(null);
                // getRequestStatusList(item.id);
              }}
            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"استان"}
              listBox={true}
              listItems={provincesResData}
              listBoxHolder={'انتخاب کنید'}
              value={provincesResData?.find(x => x.id === filters.provinces)}
              onChange={(item) => {
                updateFilter('provinces', item.id);
                getCityList(item.id);
                updateFilter("city", null);
              }}

            />
          </div>


          <div className="col-span-1">
            <MainInput2
              label={"شهرستان"}
              listBox={true}
              listItems={cityResData}
              listBoxHolder={'انتخاب کنید'}
              disable={!filters.provinces}
              value={cityResData?.find(x => x.id === filters.city)}
              onChange={(item) => {
                updateFilter('city', item.id);
              }}
            />
          </div>
        </div>


        <MainTable2
          data={tableData2}
          columns={tableColumns}
          page={page}
          setPage={setPage}
          row={row}
          setRow={setRow}
          count={count}
          loading={tableLoading}
        />
      </div>

      <BottomBox />
      {excelOpen && (
        <MainModal
          mid
          setShowModal={setExcelOpen}
          title="انتخاب ستون‌های خروجی اکسل"
          text={
            <ExportExcel
              apiUrl={exportUrl}
              columns={tableColumns}
              fileName="فهرست کاریابی‌های مجاز.xlsx"
              onClose={() => setExcelOpen(false)}
              mapData={(apiData) =>
                apiData.map((u, idx) => ({
                  row: idx + 1,
                  id: u.row ?? idx,
                  agencyName: u.karyabiName,
                  province: u.province,
                  county: u.city,
                  jobType: u.karyabiType,
                  personType: u.noeShakhs,
                  status: u.statusId,
                  issueDate: u.dateIns,
                  expireDate: u.dateEx,
                  address: u.address,
                  phone: u.phone,
                  website: u.website,
                }))
              }
            />
          }
        />

      )}
    </>
  );
};

export default KaryabiList;
