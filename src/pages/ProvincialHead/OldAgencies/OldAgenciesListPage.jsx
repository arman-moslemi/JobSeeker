
import { MainInput2, MainTable2, MainButton } from "../../../components";
import Date from "../../../assets/icons/UserIcon/Date";
import Eye from "../../../assets/icons/UserIcon/Eye";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import Download from "../../../assets/icons/UserIcon/Download";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';

const list3 = [
  {
    id: 0,
    name: 'حقیقی'
  }, {
    id: 1,
    name: 'حقوقی'
  }, {
    id: 1,
    name: 'حقیقی خارجی'
  }, {
    id: 1,
    name: 'حقوقی خارجی'
  }
];

const tableColumns1 = [
  {
    name: "row",
    title: (
      <div className="w-full flex justify-start">
        <p>ردیف</p>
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
    name: "employmentType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع کاریابی</p>
      </div>
    ),
  },
  {
    name: "requestType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع تعیین شده</p>
      </div>
    ),
  },
  {
    name: "personType",
    title: (
      <div className="w-full flex justify-center">
        <p>نوع شخص</p>
      </div>
    ),
  },
  {
    name: "nationalCode",
    title: (
      <div className="w-full flex justify-center">
        <p>کدملی</p>
      </div>
    ),
  },
  {
    name: "agencyName",
    title: (
      <div className="w-full flex justify-center">
        <p>نام کاریابی</p>
      </div>
    ),
  },
  {
    name: "city",
    title: (
      <div className="w-full flex justify-center">
        <p>شهرستان</p>
      </div>
    ),
  },
  {
    name: "status",
    title: (
      <div className="w-full flex justify-center">
        <p>وضعیت تعیین شده</p>
      </div>
    ),
  },
  {
    name: "opinion",
    title: (
      <div className="w-full flex justify-center">
        <p>ثبت نظر</p>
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

const OldAgenciesListPage = () => {
  const wrapperRef = useRef(null);
  const navigate = useNavigate();
  const [requestTypeResData, setRequestTypeResData] = useState(null);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  const [requestStatusResData, setRequestStatusResData] = useState(null);
  const [personTypeResData, setPersonTypeResData] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);

  const [filters, setFilters] = useState({
    // requestType: 0,
    employmentType: 0,
    // requestStatus: "",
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
      var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
      const response = await axiosReq("expert/GetOldKaryabi?pageNumber=" + page + "&pageSize=" + row + "&karyabiTypeCo=" + filters.employmentType + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&noeShakhsCo=" + filters.noeShakhsCo + "&search=" + filters.search, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          row: index + 1,
          name: u.karyabiName,
          employmentType: u.karyabiType,
          date: u.insertDate,
          validity: u.etebar,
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
  const getRequestStatusList = async (employmentTypeId) => {
    if (!employmentTypeId) return;
    try {
      const res = await axiosReq(`baseInfo/GetVaziat/${employmentTypeId}`, "get");
      if ((res?.status === 200 || res?.status === 204)) {
        var prov = [];
        res.data.data.forEach(item => {

          prov.push({ id: item.code, name: item.desc1 })
        });
        setRequestStatusResData(prov);
        console.log(res.data.data);
      } else {
        console.warn("Unexpected API structure:", res);
      }
    } catch (err) {
      console.error("❌ Error fetching alerts:", err);
    }
  };

  useEffect(() => {
    getTableData();
  }, [page, row, filters.employmentType, filters.requestStatus, filters.fromDate, filters.toDate, filters.requestType, filters.search]);

  useEffect(() => {
    getRequestTypeList();
    getEmploymentTypeList();
  }, []);





  const tableData1 = [
    {
      row: (
        <div className="w-full flex justify-start">
          <p>1</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p>علی معظم الدوله تهرانی</p>
        </div>
      ),
      employmentType: (
        <div className="w-full flex justify-center">
          <p>داخلی - فیزیکی</p>
        </div>
      ),
      requestType: (
        <div className="w-full flex justify-center">
          <p>صدور</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p>حقیقی</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p>۰۰۲۰۳۶۳۳۵۸</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex justify-center">
          <p>فراپویش نماد ایرانیان</p>
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p>دامغان</p>
        </div>
      ),
      status: (
        <div className="w-full flex justify-center">
          <p>تایید اصالت مجوز منقضی شده</p>
        </div>
      ),
      opinion: (
        <div className="w-full flex justify-center">
          <button
            onClick={() => navigate('/provincial/oldAgenciesList/detail')}
            className="text-[13px] font-IRANYekanBold  border-b border-dashed pb-1 border-[#000]">
            اعلام نظر
          </button>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button

            className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>
          <button
            onClick={() => navigate('/provincial/oldAgenciesList/detail')}
            className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    },
    {
      row: (
        <div className="w-full flex justify-start">
          <p>2</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p>علی معظم الدوله تهرانی</p>
        </div>
      ),
      employmentType: (
        <div className="w-full flex justify-center">
          <p>داخلی - دریایی</p>
        </div>
      ),
      requestType: (
        <div className="w-full flex justify-center">
          <p>تمدید</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p>حقیقی</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p>۰۰۲۰۳۶۳۳۵۸</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex justify-center">
          <p>توسعه هوشمند ورنا ایرانیان</p>
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p>دامغان</p>
        </div>
      ),
      status: (
        <div className="w-full flex justify-center">
          <p>تایید اصالت مجوز منقضی شده</p>
        </div>
      ),
      opinion: (
        <div className="w-full flex justify-center">
          <span className="px-3 py-[5px] min-w-[80px]  rounded-full bg-lightRed text-darkRed text-[13px] font-IRANYekanBold">
            رد شده
          </span>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>
          <button
            onClick={() => navigate('/provincial/oldAgenciesList/detail')}
            className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    },
    {
      row: (
        <div className="w-full flex justify-start">
          <p>3</p>
        </div>
      ),
      fullName: (
        <div className="w-full flex justify-start">
          <p>علی معظم الدوله تهرانی</p>
        </div>
      ),
      employmentType: (
        <div className="w-full flex justify-center">
          <p>داخلی - الکترونیکی</p>
        </div>
      ),
      requestType: (
        <div className="w-full flex justify-center">
          <p>تعلیق</p>
        </div>
      ),
      personType: (
        <div className="w-full flex justify-center">
          <p>حقیقی</p>
        </div>
      ),
      nationalCode: (
        <div className="w-full flex justify-center">
          <p>۰۰۲۰۳۶۳۳۵۸</p>
        </div>
      ),
      agencyName: (
        <div className="w-full flex justify-center">
          <p>شرکت توسعه هوشمند ورنا ایرانیان</p>
        </div>
      ),
      city: (
        <div className="w-full flex justify-center">
          <p>دامغان</p>
        </div>
      ),
      status: (
        <div className="w-full flex justify-center">
          <p>تایید اصالت مجوز منقضی شده</p>
        </div>
      ),
      opinion: (
        <div className="w-full flex justify-center">
          <span className="px-3 py-[5px] min-w-[80px] rounded-full bg-[#D4F5D7] text-[#167B1B] text-[13px] font-IRANYekanBold">
            تایید شده
          </span>
        </div>
      ),
      operation: (
        <div className="w-full flex justify-center gap-2">
          <button
            onClick={() => navigate('/provincial/oldAgenciesList/detail')}
            className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center">
            <Download />
          </button>
          <button className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
            <Eye color={"#F6AE2D"} />
          </button>
        </div>
      ),
    },

  ];

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
        <div className="flex justify-end">
          <div >
            <MainButton label="گزارش‌گیری" icon={< Analysis color={"#86BBD8"} />} />
          </div>
        </div>
        <div className="w-full grid grid-cols-4 a1475:grid-cols-2 sm:grid-cols-1 gap-3 mt-3">
          <div className="col-span-4 a1475:col-span-2 mb-3 sm:col-span-1">
            <div className="w-[75%] a1475:w-full">
              <MainInput2
                label={'جستجو'}
                holder={'جستجو بر اساس نام و نام خانوادگی متقاضی و کدملی و نام کاریابی و ..'}
                value={filters.search}
                onChange={(e) => updateFilter('search', e.target.value)}
              />

            </div>
          </div>
          {/* <div className="col-span-1 ">
            <MainInput2
              label={'نوع درخواست'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={requestTypeResData}
              value={requestTypeResData?.find(x => x.id === filters.requestType)}
              onChange={(item) => updateFilter('requestType', item.id)}
            />
          </div> */}
          <div className="col-span-1 ">
            <MainInput2
              label={'نوع کاریابی'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={employmentTypeResData}
              value={employmentTypeResData?.find(x => x.id === filters.employmentType)}
              onChange={(item) => {
                updateFilter('employmentType', item.id);
                updateFilter('requestStatus', null);
                setRequestStatusResData(null);
                getRequestStatusList(item.id);
              }}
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
            <MainTable2 data={tableData1} columns={tableColumns1} />
          }
        </div>
      </div>
    </div>
  )

}

export default OldAgenciesListPage;