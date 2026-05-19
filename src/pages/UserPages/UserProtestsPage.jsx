import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { OrbitProgress } from 'react-loading-indicators';
import { MainInput2, MainTable2, MainModal, UploadFile } from "../../components";
import Date from '../../assets/icons/UserIcon/Date';
import Eye from '../../assets/icons/UserIcon/Eye';
import TagFile from '../../assets/icons/UserIcon/TagFile';
import Info from '../../assets/icons/UserIcon/InfoTab';
import { axiosReq } from "../../commons/axiosReq";
import { useFormik } from "formik";
import * as Yup from "yup";
import Cookies from 'universal-cookie';
import { apiUrl } from '../../commons/inFormTypes';

const list1 = [
  { id: 1, name: 'در انتظار بررسی اولیه' },
  { id: 2, name: 'اعلام نقص شده' },
  { id: 3, name: 'در انتظار برگزاری جلسه' },
  { id: 4, name: 'اعلام وضعیت نهایی' },
];

const list2 = [
  { id: 1, name: '12536589 - صدور مجوز - کاریابی داخلی - الکترونیکی' },
  { id: 2, name: '12536589 - صدور مجوز - کاریابی داخلی - الکترونیکی' },
  { id: 3, name: '12536589 - صدور مجوز - کاریابی داخلی - الکترونیکی' },
  { id: 4, name: '12536589 - صدور مجوز - کاریابی داخلی - الکترونیکی' },
];

const tableColumns1 = [
  {
    name: 'row',
    title: <div className='w-full flex justify-start'><p>ردیف</p></div>,
  },
  {
    name: 'number',
    title: <div className='w-full flex justify-start'><p>شماره درخواست</p></div>,
  },
  {
    name: 'requestType',
    title: <div className='w-full flex justify-center'><p>نوع درخواست</p></div>,
  },
  {
    name: 'employmentType',
    title: <div className='w-full flex justify-center'><p>نوع کاریابی - نوع مجوز</p></div>,
  },
  {
    name: 'date',
    title: <div className='w-full flex justify-center'><p>تاریخ ثبت درخواست</p></div>,
  },
  {
    name: 'latestStatus',
    title: <div className='w-full flex justify-center'><p>آخرین وضعیت</p></div>,
  },
  {
    name: 'view',
    title: <div className='w-full flex justify-end pl-6'><p>مشاهده اعتراض</p></div>,
  },
];

const UserProtestsPage = () => {
  const navigate = useNavigate();

  const [addProtestModal, setAddProtestModal] = useState(false);
  const [viewProtestModal, setViewProtestModal] = useState(false);
  const [page, setPage] = useState(1);
  const [row, setRow] = useState(10);
  const [count, setCount] = useState();
  const [employmentTypeResData, setEmploymentTypeResData] = useState(null);
  const [requestStatusResData, setRequestStatusResData] = useState(null);
  const [tableLoading, setTableLoading] = useState(true);
  const [fileLoading, setFileLoading] = useState(true);
  const [viewInfoModal, setViewInfoModal] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [sendEterasDescription, setSendEterasDescription] = useState("");
  const [tableData, setTableData] = useState([]);
  const [filesData, setFilesData] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [modalStatus, setModalStatus] = useState(null);
  const [sel, setSel] = useState(null);

  const protestValidationSchema = Yup.object().shape({
    requestId: Yup.string().required("انتخاب پرونده الزامی است"),
    description: Yup.string()
      .required("وارد کردن توضیحات الزامی است")
      .min(10, "حداقل 10 کاراکتر وارد کنید"),
    file: Yup.string().required("این فیلد الزامی است"),

    // file: Yup.mixed()
    //   .required("بارگذاری فایل الزامی است"),
  });

  const protestFormik = useFormik({
    initialValues: {
      requestId: "",
      description: "",
      file: "",
    },
    validationSchema: protestValidationSchema,
    onSubmit: async (values, { resetForm }) => {
      console.log("FORM SUBMITTED", values);
      console.log("ggg");
      console.log(protestFormik.values.requestId);
      console.log("bbb");
      console.log(protestFormik.errors.requestId);
      try {

        const payload = {
          description: values.description,
          userEterasFile: values.file,
          type: values.requestId.split('T')[1]
        };

        const res = await axiosReq(`request/CreateKaryabiEterazByUserId/${values.requestId.split('T')[0]}`, "post", payload);

        if (res?.status === 200 || res?.status === 201) {
          resetForm();
          setSelectedFile(null);
          setAddProtestModal(false);
          getTableData();
        }

      } catch (err) {
        console.error("❌ Error creating protest:", err);
      }
    },
  });
  console.log("ggg");
  console.log(filesData);
  console.log("bbb");
  console.log(protestFormik.errors.requestId);
  const [filters, setFilters] = useState({
    employmentType: 0,
    requestStatus: 0,
    fromDate: "",
    toDate: "",
    noeShakhsCo: 0,
    requestType: 0,
  });
  const updateFilter = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleOpenProtestModal = (status) => {
    setModalStatus(status);
    setViewProtestModal(true);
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

  const getTableData = async () => {
    setTableLoading(true);
    try {
      
      var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";    
                  const cookies = new Cookies();
      
      const response = await axiosReq("request/GetEterazByUserId?pageNumber=" + page + "&pageSize=" + row + "&karyabiTypeCo=" + filters.employmentType + "&vaziatCode=" + noe + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&nationalCode=" + cookies.get("userNationalCode") + "&requestType=" + filters.requestType + "&noeShakhsCo=" + filters.noeShakhsCo, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prot = []
        setCount(response.data?.count)
        const list = response?.data?.data?.data ?? [];
        const mapped = list.map((u, index) => ({
          row: index + 1,
          number: u.requestNumber,
          requestType: u.requestType,
          employmentType: u.karyabiType,
          date: u.insertDate,
          latestStatus: u.vaziatName,
          view: u.idm,
          sendEterasDescription: u.sendEterasDescription,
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

  const getFiles = async () => {
    setFileLoading(true);
    try {
    const cookies = new Cookies();
      const response = await axiosReq("request/GetEterazByUserId?pageNumber=" + 1 + "&pageSize=" + 50 + "&karyabiTypeCo=" + 0 + "&vaziatCode=" + "" + "&startDate=" + "" + "&endDate=" + "" + "&nationalCode=" + cookies.get("userNationalCode") + "&requestType=" + 0 + "&noeShakhsCo=" + 0 + "&eteraz=" + true, "get");
      console.log("Response from getTableData API:");
      console.log(response)

      if (response?.status === 200 || response?.status === 204) {
        var prov = [];
        response.data.data.data.forEach(item => {

          prov.push({ id: item.idm + "T" + item.type, name: <p>{item.requestNumber} - {item.requestType} - {item.karyabiType}</p> })
        });
        setFilesData(prov);
        console.log("bnbnb");
        console.log(response.data.data.data);
      }

    } catch (error) {
      console.error("Error fetching user data:", error);
    }
    finally {
      setFileLoading(false);
    }
  };

  useEffect(() => {
    getTableData();
  }, [page, row, filters.employmentType, filters.requestStatus, filters.fromDate, filters.toDate]);

  useEffect(() => {
    getEmploymentTypeList();
  }, []);

  const tableData1 = tableData.map((data, index) => ({

    row: <div className="w-full flex justify-start"><p>{data.row}</p></div>,
    number: <div className="w-full flex justify-start"><p>{data.number}</p></div>,
    requestType: <div className="w-full flex justify-center"><p>{data.requestType}</p></div>,
    employmentType: <div className="w-full flex justify-center"><p>{data.employmentType}</p></div>,
    date: <div className="w-full flex justify-center"><p>{data.date}</p></div>,
    latestStatus: <div className='w-full flex justify-center'><div onClick={() => { setSelectedStatus(data?.latestStatus); setViewInfoModal(true); }} className='cursor-pointer'><Info /></div></div>,
    view: <div className='w-full flex justify-end pl-12'><button onClick={() => { setSendEterasDescription(data?.sendEterasDescription); setViewProtestModal(true);setSel(data) }} className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Eye color={'#F6AE2D'} /></button></div>,

  }));
 const handleDownload = async (item) => {
        try {
                   const cookies = new Cookies();
                      
                      // const token = localStorage.getItem('token'); // or wherever you store your token
                      const response = await fetch(`${apiUrl}file/download/${item}`, {
                          method: 'GET',
                          headers: {
                               'Authorization': `Bearer ${cookies.get('token')}`, // if needed
                              'Accept': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                          }
                      });
              
                      if (!response.ok) {
                          throw new Error(`HTTP error! status: ${response.status}`);
                      }
              
                      const blob = await response.blob();
                      
                      // Get filename from Content-Disposition header
                      const contentDisposition = response.headers.get('content-disposition');
                      let filename = item;
                      if (contentDisposition) {
                          const filenameMatch = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
                          if (filenameMatch && filenameMatch[1]) {
                              filename = filenameMatch[1].replace(/['"]/g, '');
                          }
                      }
              
                      // Ensure filename has correct extension
                      // if (!filename.endsWith('.xlsx') && !filename.endsWith('.xls')) {
                      //     filename += '.xlsx';
                      // }
              
                      const url = window.URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = filename;
                      document.body.appendChild(a);
                      a.click();
                      
                      // Cleanup
                      setTimeout(() => {
                          document.body.removeChild(a);
                          window.URL.revokeObjectURL(url);
                      }, 100);
                      
                  } catch (error) {
                      console.error("Error downloading file:", error);
                  }
    };

  return (
    <div className="w-full px-[23px] pt-[57px] pb-[70px]">
      <div className="w-full rounded-[15px] bg-white px-[24px] pt-[35px] pb-[70px]">
        <div className='w-full  justify-between items-end'>
          <div className='w-full flex justify-end'>
            <button
              onClick={() => { setAddProtestModal(true); getFiles(); }}
              className='w-[210px] h-[48px] mb-5 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
            >
              <p className='text-[22px] font-IRANYekanExtra text-white ml-2'>+</p>
              <p className='text-[18px] font-IRANYekanExtra text-white'>ثبت اعتراض جدید</p>
            </button>
          </div>
          <div className="w-full grid grid-cols-4 minxl:grid-cols-2 md:grid-cols-1 gap-2">
            <div className="col-span-1">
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
            {/* <div className="col-span-1">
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
            <div className="col-span-1">
              <MainInput2
                date={true}
                leftIcon={<Date />}
                label={'از تاریخ '}
                value={filters.fromDate}
                onChange={(val) => updateFilter('fromDate', val)}
              />
            </div>
            <div className="col-span-1">
              <MainInput2
                date={true}
                leftIcon={<Date />}
                label={'تا تاریخ '}
                value={filters.toDate}
                onChange={(val) => updateFilter('toDate', val)}
              />
            </div>
          </div>

        </div>

        <div className='w-full mt-6'>
          {tableLoading ?
            <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
            :
            <MainTable2 data={tableData1} columns={tableColumns1} count={count} page={page} setPage={setPage} row={row} setRow={setRow} />
          }
        </div>
      </div>

      {/* مودال ثبت اعتراض جدید */}
      {addProtestModal && (
        <MainModal
          title={'ثبت اعتراض جدید'}
          mid={true}
          setShowModal={setAddProtestModal}
          text={
            fileLoading ?
              <div className='w-full flex justify-center'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
              :
              <form onSubmit={protestFormik.handleSubmit} className='flex flex-col w-full'>
                <p className='w-full text-[17px] font-IRANYekanExtra'>
                  درخواستی که نیاز به ثبت اعتراض دارد را انتخاب کنید.
                </p>
                <div className="w-full mt-[10px]">
                  <MainInput2
                    label={'در اینجا فقط پرونده‌هایی که بازه زمانی مجاز برای ثبت اعتراض دارند نمایش داده می‌شود'}
                    listBox={true}
                    listBoxHolder={'انتخاب کنید'}
                    listItems={filesData}
                    value={filesData?.find(x => x.id === protestFormik.values.requestId) || null}
                    onChange={(item) =>
                      protestFormik.setFieldValue("requestId", item.id)
                    }
                    onBlur={() => protestFormik.setFieldTouched("requestId", true)}
                    error={
                      protestFormik.touched.requestId && protestFormik.errors.requestId
                    }
                  />
                </div>
                <div className='w-full mt-[21px]'>
                  <MainInput2
                    label={'توضیحات خود را اینجا بنویسید'}
                    longText={true}
                    holder={'توضیحات خود را اینجا بنویسید'}
                    value={protestFormik.values.description}
                    onChange={(e) =>
                      protestFormik.setFieldValue("description", e.target.value)
                    }
                    onBlur={() => protestFormik.setFieldTouched("description", true)}
                    error={
                      protestFormik.touched.description && protestFormik.errors.description
                    }
                  />
                </div>
                <p className='text-[15px] font-IRANYekanBold mt-[17px] mb-2'>بارگزاری فایل</p>
                <div className='w-full'>
                  <UploadFile
                    setFile={(f) => {
                      protestFormik.setFieldValue("file", f || "");
                    }}
                    type={protestFormik.values.requestId.split('T')[1]}
                  />
                </div>
                <div className='w-full flex justify-center'>
                  <button
                    type="submit"
                    className='w-[145px] h-[48px] mt-11 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
                  >
                    <p className='text-[18px] text-white font-IRANYekanExtra'>ارسال</p>
                  </button>
                </div>
              </form>
          }
        />
      )}

      {/* مودال مشاهده اعتراض */}
      {viewProtestModal && (
        <MainModal
          title={'مشاهده اعتراض'}
          mid={true}
          setShowModal={setViewProtestModal}
          text={
            <div className='flex flex-col w-full'>
              {/* چیپ وضعیت بالای مودال */}
              {/* <div className='w-full flex justify-end'>
                {modalStatus === "rejected" ? (
                  <div className='bg-darkRed w-[90px] h-[30px] rounded-full flex justify-center items-center'>
                    <p className='text-[14px] text-white font-IRANYekanExtra'>رد شده</p>
                  </div>
                ) : modalStatus === "defect" ? (
                  <div className='bg-mainYellow w-[128px] h-[30px] rounded-full flex justify-center items-center'>
                    <p className='text-[14px] text-white font-IRANYekanExtra'>اعلام نقص شده</p>
                  </div>
                ) : (
                  <div className='bg-mainGreen w-[90px] h-[30px] rounded-full flex justify-center items-center'>
                    <p className='text-[14px] text-white font-IRANYekanExtra'>تایید شده</p>
                  </div>
                )}
              </div> */}

              {/* متن اعتراض کاربر */}
              <div className='w-full bg-lightLightBlue rounded-[5px] p-4 my-4'>
                <p className='w-full text-[15px] font-IRANYekanMedium mb-[10px]'>
                  {sendEterasDescription}
                </p>
                <div className='w-full flex justify-start'>
                  <div onClick={()=>handleDownload(sel?.userEterazFileName)} className='h-[33px] bg-mainBlue rounded-full px-4 flex justify-center items-center cursor-pointer'>
                    <TagFile />
                    <p className='text-[15px] text-white font-IRANYekanMedium mr-[9px]'>{sel?.userEterazFileName}</p>
                  </div>
                </div>
              </div>

              {/* نتیجه ارزیابی */}
              <p className='text-[18px] font-IRANYekanExtra'>نتیجه ارزیابی</p>
              {sel?.setadResponse?
              <div className='w-full bg-lightYellow rounded-[5px] p-4 mt-3'>
                <p className='w-full text-[15px] font-IRANYekanMedium mb-[10px]'>
                {sel?.setadResponse}
                </p>
                <div className='w-full flex justify-start'>
                  <div onClick={()=>handleDownload(sel?.setadEterazFileName)} className='h-[33px] bg-mainBlue rounded-full px-4 flex justify-center items-center cursor-pointer'>
                    <TagFile />
                    <p className='text-[15px] text-white font-IRANYekanMedium mr-[9px]'>{sel?.setadEterazFileName}</p>
                  </div>
                </div>
              </div>:null}

              {/* فقط اگر "اعلام نقص شده" باشد، امکان توضیح و آپلود مجدد نشان داده شود */}
              {modalStatus === "defect" && (
                <>
                  <div className='w-full mt-[21px]'>
                    <MainInput2
                      label={'توضیحات خود را اینجا بنویسید'}
                      longText={true}
                      holder={'توضیحات خود را اینجا بنویسید'}
                    />
                  </div>
                  <p className='text-[15px] font-IRANYekanBold mt-[17px] mb-2'>بارگزاری فایل</p>
                  <div className='w-full'><UploadFile /></div>
                </>
              )}

              <div className='w-full flex justify-center'>
                <button
                  onClick={() => setViewProtestModal(false)}
                  className='w-[145px] h-[48px] mt-11 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'
                >
                  <p className='text-[18px] text-white font-IRANYekanExtra'>بستن</p>
                </button>
              </div>
            </div>
          }
        />
      )}
      {viewInfoModal && (
        <MainModal
          title={'آخرین وضعیت'}

          setShowModal={setViewInfoModal}
          text={
            <p className='font-IRANYekanBold text-[17px]'>{selectedStatus}</p>
          }
        />
      )}
    </div>
  );
};

export default UserProtestsPage;
