import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainTable2, MainModal } from "../../components";
import { OrbitProgress } from 'react-loading-indicators';
import Date from '../../assets/icons/UserIcon/Date';
import Eye from '../../assets/icons/UserIcon/Eye';
import DotDotDot from '../../assets/icons/UserIcon/DotDotDot';
import Download from '../../assets/icons/UserIcon/Download';
import MainSearch from '../../assets/icons/UserIcon/MainSearch';
import { axiosReq } from "../../commons/axiosReq";
import Cookies from 'universal-cookie';



const tableColumns1 = [
  {
    name: 'row',
    title: <div className='w-full flex justify-start'><p>ردیف</p></div>,
  },
  {
    name: 'name',
    title: <div className='w-full flex justify-start'><p>نام کاریابی</p></div>,
  },
  {
    name: 'employmentType',
    title: <div className='w-full flex justify-center'><p>نوع کاریابی - نوع مجوز</p></div>,
  },
  {
    name: 'date',
    title: <div className='w-full flex justify-center'><p>تاریخ صدور مجوز</p></div>,
  },
  {
    name: 'validity',
    title: <div className='w-full flex justify-center'><p>مدت اعتبار </p></div>,
  },
  {
    name: 'operation',
    title: <div className='w-full flex justify-end pl-10'><p>عملیات</p></div>,
  },
];

const UserLicensesPage = () => {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [otherClick, setOderKlick] = useState(false);
  const [voluntaryCancellationModal, setVoluntaryCancellationModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const [requestTypeResData, setRequestTypeResData] = useState(null);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [tableData, setTableData] = useState([]);
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  const [requestStatusResData, setRequestStatusResData] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);
  const [menuPosition, setMenuPosition] = useState(null);
  const [activeRow, setActiveRow] = useState(null);


  const [filters, setFilters] = useState({
    requestType: 0,
    employmentType: 0,
    requestStatus: "",
    fromDate: "",
    toDate: "",
    noeShakhsCo: 0,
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
                              const cookies = new Cookies();
                              const userNationalCode = cookies.get("userNationalCode");
      var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
      const response = await axiosReq("request/GetSodorByUser?pageNumber=" + page + "&pageSize=" + row + "&karyabiTypeCo=" + filters.employmentType + "&vaziatCode=" + noe + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&nationalCode=" + userNationalCode + "&requestType=" + filters.requestType + "&noeShakhsCo=" + filters.noeShakhsCo, "get");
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
  }, [page, row, filters.employmentType, filters.requestStatus, filters.fromDate, filters.toDate, filters.requestType]);

  useEffect(() => {
    getRequestTypeList();
    getEmploymentTypeList();
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOderKlick(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const tableData1 = tableData.map((data, index) => (
    {
      row: <div className='w-full flex justify-start'><p>{data.row}</p></div>,
      name: <div className='w-full flex justify-start'><p>{data.name}</p></div>,
      employmentType: <div className='w-full flex justify-center'><p>{data.employmentType}</p></div>,
      date: <div className='w-full flex justify-center'><p>{data.date}</p></div>,
      validity: <div className='w-full flex justify-center'><p>{data.validity} روز</p></div>,
      operation: (
        <div
          ref={wrapperRef}
          className='w-full flex justify-end pl-2 relative'
        >
          <button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'>
            <Download />
          </button>
          <button onClick={() => navigate("/user/requestInformation/personal", { state: data.view })} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center ml-[6px]'>
            <Eye color={'#F6AE2D'} />
          </button>
          <button
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();

              setMenuPosition({
                top: rect.bottom + window.scrollY,
                left: rect.left + window.scrollX
              });

              setActiveRow(data.operation);
              setOderKlick(true);
            }}
            className='w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center'
          >
            <DotDotDot />
          </button>

          {otherClick && (
            <div className='absolute z-10 top-8 w-[150px] bg-white rounded-[10px] shadow-mainBlueButtonShadow px-[10px] py-2'>
              <p
                onClick={() => setVoluntaryCancellationModal(true)}
                className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'
              >
                تمدید
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                تعلیق
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                ابطال
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                انصراف(لغو داوطلبانه)
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                انتقال مجوز
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                ایجاد دفتر نمایندگی
              </p>
              <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
                تغییر مدیرفنی
              </p>
            </div>
          )}
        </div>
      ),
    }));

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[50px] pb-[70px]">
        {/* فیلترها */}
        <div className="w-full grid grid-cols-12 e1440:grid-cols-11 minxl:grid-cols-7 sm:grid-cols-4 gap-2 ">
          {/* نوع درخواست */}
          <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
            <MainInput2
              label={'نوع درخواست'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={requestTypeResData}
              value={requestTypeResData?.find(x => x.id === filters.requestType)}
              onChange={(item) => updateFilter('requestType', item.id)}
            />
          </div>

          {/* نوع کاریابی */}
          <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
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

          {/* وضعیت درخواست */}
          <div className="col-span-3 minxl:col-span-3 sm:col-span-4">
            <MainInput2
              label={'وضعیت درخواست'}
              listBox={true}
              listBoxHolder={'انتخاب کنید'}
              listItems={requestStatusResData}
              disable={!filters.employmentType}
              value={requestStatusResData?.find(x => x.id === filters.requestStatus)}
              onChange={(item) => updateFilter('requestStatus', item.id)}
            />
          </div>

          {/* از تاریخ / تا تاریخ */}
          <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={'از تاریخ '}
              value={filters.fromDate}
              onChange={(val) => updateFilter('fromDate', val)}
            />
          </div>
          <div className="col-span-2 minxl:col-span-2 u390:col-span-4">
            <MainInput2
              date={true}
              leftIcon={<Date />}
              label={'تا تاریخ '}
              value={filters.toDate}
              onChange={(val) => updateFilter('toDate', val)}
            />
          </div>
        </div>

        {/* جدول */}
        <div className='w-full mt-6'>
          {tableLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :
            <MainTable2 data={tableData1} columns={tableColumns1} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
          }
        </div>
      </div>

      {otherClick && menuPosition && (
        <div
          style={{
            position: "absolute",
            top: menuPosition.top,
            left: menuPosition.left,
            zIndex: 9999
          }}
          className="w-[150px] bg-white rounded-[10px] shadow-mainBlueButtonShadow px-[10px] py-2"
        >
          <p
            onClick={() => {
              setVoluntaryCancellationModal(true);
              setOderKlick(false);
            }}
            className='w-full cursor-pointer text-[14px] font-IRANYekanBold mb-[7px]'
          >
            تمدید
          </p>
          <p className='w-full cursor-pointer text-[14px] font-IRANYekanBold mb-[7px]'>
            تعلیق
          </p>
          <p className='w-full cursor-pointer text-[14px] font-IRANYekanBold mb-[7px]'>
            ابطال
          </p>
          <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
            انصراف(لغو داوطلبانه)
          </p>
          <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
            انتقال مجوز
          </p>
          <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
            ایجاد دفتر نمایندگی
          </p>
          <p className='w-full cursor-pointer flex justify-start text-[14px] font-IRANYekanBold mb-[7px]'>
            تغییر مدیرفنی
          </p>
        </div>
      )}

      {/* مودال لغو داوطلبانه */}
      {voluntaryCancellationModal && (
        <MainModal
          title={'لغو داوطلبانه'}
          mid={true}
          setShowModal={setVoluntaryCancellationModal}
          text={
            <div className='flex flex-col w-full'>
              <div className="w-full mt-[10px]">
                <MainInput2
                  label={'تعداد روز مد نظر برای لغو داوطلبانه این کاریابی را وارد کنید.'}
                  holder={'مثلاً ۳۰'}
                />
              </div>
              <div className='w-full flex justify-center'>
                <button
                  onClick={() => {
                    setVoluntaryCancellationModal(false);
                    setSuccessModal(true);
                  }}
                  className='w-[145px] h-[48px] mt-10 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
                >
                  <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت</p>
                </button>
              </div>
            </div>
          }
        />
      )}

      {/* مودال موفقیت */}
      {successModal && (
        <MainModal
          big={false}
          setShowModal={setSuccessModal}
          text={
            <div className='flex flex-col items-center'>
              <div><MainSearch /></div>
              <p className='text-[18px] font-IRANYekanMedium mt-4'>
                درخواست شما با موفقیت ثبت شد !
              </p>
              <p className='text-[18px] font-IRANYekanMedium mt-1'>
                نتیجه‌ی بررسی این درخواست به شما اطلاع داده خواهد شد.
              </p>
            </div>
          }
          modalButton={
            <div className='w-full flex justify-center'>
              <button
                onClick={() => {
                  setSuccessModal(false);
                  navigate("/user/dashboard");
                }}
                className='px-[23px] h-[48px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
              >
                <p className='text-[18px] text-white font-IRANYekanExtra'>
                  بازگشت به داشبورد
                </p>
              </button>
            </div>
          }
        />
      )}
    </div>
  );
};

export default UserLicensesPage;
