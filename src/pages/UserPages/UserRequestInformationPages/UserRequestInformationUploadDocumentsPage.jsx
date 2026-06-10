import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1, UploadFile, MainModal } from "../../../components";
import NoData from '../../../assets/icons/UserIcon/NoData';
import Download from '../../../assets/icons/UserIcon/Download';
import Eye from '../../../assets/icons/UserIcon/Eye';
import MainSearch from '../../../assets/icons/UserIcon/MainSearch';
import Ok from '../../../assets/icons/UserIcon/Ok';
import Warning from '../../../assets/icons/UserIcon/Warning';
import * as Yup from "yup";
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { axiosReq } from "../../../commons/axiosReq";
import { Formik, useFormik, validateYupSchema } from "formik";
import Cookies from 'universal-cookie';
import { apiUrl } from '../../../commons/inFormTypes';
import Info from '../../../assets/icons/UserIcon/Info';
import samplePdf from "../../../files/dasturAmalDaryayi.docx";


const list1 = [
    {
        id: 1,
        name: 'عکس 4*3',
    },
    {
        id: 2,
        name: 'اساسنامه شرکت',
    },
    {
        id: 3,
        name: 'مستندات وب‌سایت (اسکرین شات از صفحه اصلی سایت)',
    },
    {
        id: 4,
        name: 'کارت پایان خدمت',
    },
    {
        id: 5,
        name: 'گواهی عدم سوپیشینه',
    },
    {
        id: 6,
        name: 'گواهی‌نامه معتبر از موسسات آموزشی زبان خارجی',
    },
]

const tableColumns1 = [
    {
        name: 'name',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>نام فایل</p></div>,
    },
    {
        name: 'type',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>نوع فایل</p></div>,
    },
    {
        name: 'Operation',
        title: <div className='w-full flex justify-end pl-14'><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
    }
];



const tableColumns2 = [
    {
        name: 'title',
        title: <div className='w-full flex justify-start'><p className='text-[18px] font-IRANYekanExtra'>گام</p></div>,
    },
    {
        name: 'date',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>آخرین تاریخ به‌روزرسانی</p></div>,
    },
    {
        name: 'status',
        title: <div className='w-full flex justify-center'><p className='text-[18px] font-IRANYekanExtra'>وضعیت</p></div>,
    }

];

const tableData2 = [
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی اولیه مدارک</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">ارسال دعوت‌نامه برای هیئت استانی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">بررسی قبض مالیاتی</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Warning /></div></div>,

    },
    {
        title: <p className="text-[15px] font-IRANYekanMedium">درخواست شما رد شد.</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
        status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center'><NotOk /></div></div>,
    },

];




const UserRequestInformationUploadDocumentsPage = () => {

    const navigate = useNavigate();
    const [isFile, setIsFile] = useState(true);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [showRejectReasonModal, setShowRejectReasonModal] = useState(false);
    const [protest, setProtest] = useState(false);
    const [fileResData, setFileResData] = useState(null);
    const [fileData, setFileData] = useState(null);
    const [karyabiType, setKaryabiType] = useState(null);
    const [loading, setLoading] = useState(false);
    const [getloading, setGetloading] = useState(false);
    const [editable, setEditable] = useState(true);
    const [signPreview, setSignPreview] = useState("");
    const [showPicModal, setShowPicModal] = useState(false);
    const [userKaryabiType, setUserKaryabiType] = useState("");

    const mainListFormikRef = React.useRef(null);

    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    };
    const savedView = getCookie("requestView");


    const mainListSchema = Yup.object({
        uploadType: Yup.number().required("این فیلد الزامی است"),
        file: Yup.string().required("این فیلد الزامی است"),
    });
    const [mainListForm, setMainListForm] = useState({
        uploadType: "",
        file: "",
    });

    useEffect(() => {
        const cookies = new Cookies();
        setUserKaryabiType(cookies.get("userKaryabiType"));
    }, []);

    useEffect(() => {
        getFileList();
    }, []);

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setGetloading(true);
                const url = `request/file/${savedView}`;
                const res = await axiosReq(url, "get");

                if (res?.status === 200 || res?.status === 204) {
                    const data = res.data.data;

                    setFileData(data);

                    if (data?.existingUploaded && data.existingUploaded.length > 0) {
                        setIsFile(true);
                    } else {
                        setIsFile(false);
                    }
                    setEditable(res.data?.data?.isEditable)
                    setGetloading(false);

                }
            } catch (error) {
                console.log("error in get:", error);
            }
        };
        fetchInitialData();
    }, [savedView]);


    const getFileList = async () => {
        try {
            setGetloading(true);
            const res = await axiosReq(`request/file/${savedView}`, "get");

            if (res?.status === 200 || res?.status === 204) {

                const data = res.data.data;

                setFileData(data);
                setKaryabiType(data.karyabiType);
                setEditable(data.isEditable);

                // فایل‌های قبلاً آپلود شده
                const uploadedIds =
                    data.existingUploaded?.map(x => x.uploadTypeCo) || [];

                // فقط فایل‌هایی که هنوز آپلود نشده‌اند
                const remaining =
                    data.uploadTypes
                        ?.filter(x => !uploadedIds.includes(x.id))
                        .map(x => ({
                            id: x.id,
                            name: x.title
                        })) || [];

                setFileResData(remaining);

                setIsFile(data.existingUploaded?.length > 0);
                setGetloading(false);

            }
        } catch (err) {
            console.error("❌ Error fetching files:", err);
        }
    };

    const handleFinalSubmit = async () => {

        if (fileResData && fileResData.length > 0) {
            alert(`هنوز ${fileResData.length} مدرک بارگذاری نشده است.`);
            return;
        }

        try {
            setLoading(true);

            const res = await axiosReq(`request/file/${savedView}`, "put");

            if (res?.status === 200 || res?.status === 204) {
                setShowSuccessModal(true);
            }

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    const downloadBase64File = (base64Data, fileName) => {
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);

        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], {
            type: "application/pdf",
        });

        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = fileName;

        document.body.appendChild(link);
        link.click();

        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
    };

    // const handleFinalSubmit = async () => {
    //     try {
    //         setLoading(true);

    //         const res = await axiosReq(`request/file/${savedView}`, "put");

    //         if (res?.status === 200 || res?.status === 204) {
    //             setShowSuccessModal(true);
    //         }
    //     } catch (error) {
    //         console.log(error);
    //     } finally {
    //         setLoading(false);
    //     }
    // };

    // const tableData1 = [
    //     {
    //         name: <>{protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">Pic.png</p>
    //             : <p className="text-[14px] font-IRANYekanMedium">Pic.png</p>
    //         }</>,
    //         type: <> {protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">عکس پرسنلی 4*3</p>
    //             : <p className="text-[14px] font-IRANYekanMedium">عکس پرسنلی 4*3</p>
    //         } </>,
    //         Operation: <> {protest ? <div className='flex justify-end items-center'><button onClick={() => setShowRejectReasonModal(true)} className='px-[7px] h-[26px] bg-mainOrange rounded-[5px] flex justify-center items-center'><p className='text-[14px] text-white font-IRANYekanMedium'>مشاهده علت و بارگذاری مجدد</p></button></div>
    //             : <div className='flex justify-end items-center pl-[46px]'><button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button><button className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Eye color={'#F6AE2D'} /></button></div>
    //         }</>,
    //     },
    //     {
    //         name: <p className="text-[14px] font-IRANYekanMedium">اساسنامه.pdf</p>,
    //         type: <p className="text-[14px] font-IRANYekanMedium">اساسنامه شرکت</p>,
    //         Operation: <div className='flex justify-end items-center pl-[46px]'>
    //             <button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
    //         </div>,
    //     }
    // ];
    const tableData1 =
        fileData?.existingUploaded?.map((item) => ({
            name: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {item.fileName}
                </p>
            ),

            type: (
                <p className="text-[14px] font-IRANYekanMedium">
                    {item.fileShowName}
                </p>
            ),

            Operation: (
                <div className="flex justify-end items-center pl-[46px]">
                    <button onClick={() => { item?.fileBase ? downloadBase64File(item?.fileBase, item.fileName) : handleDownload(item.fileName); }} className="w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]">
                        <Download />
                    </button>

                    <button onClick={() => { item?.fileBase ? setSignPreview("data:image/{" + item.fileName + "};base64," + item?.fileBase) : loadSignatureImage(item.fileName); setShowPicModal(true); }} className="w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center">
                        <Eye color={'#F6AE2D'} />
                    </button>
                </div>
            ),
        })) || [];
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
    const loadSignatureImage = async (fileName) => {
        try {

            const res = await axiosReq(
                `file/GetBase64?fileName=${encodeURIComponent(fileName)}`,
                "get"
            );

            setSignPreview(res.data.base64);

        } catch (err) {
            console.log(err);
        }
    };
    return (
        <>
            <Formik
                initialValues={mainListForm}
                validationSchema={mainListSchema}
                onSubmit={async (values, { resetForm }) => {
                    try {

                        // جلوگیری از آپلود تکراری
                        const alreadyUploaded = fileData?.existingUploaded?.some(
                            f => f.uploadTypeCo === values.uploadType
                        );

                        if (alreadyUploaded) {
                            alert("این نوع مدرک قبلاً بارگذاری شده است.");
                            return;
                        }

                        const payload = {
                            idMoteghazi: savedView,
                            fileName: values.file,
                            uploadTypeCo: values.uploadType,
                            karyabiType: karyabiType,
                        };

                        const res = await axiosReq(
                            "file/UploadFileRequset",
                            "post",
                            payload
                        );

                        if (res?.status === 200 || res?.status === 204) {

                            // بدون reload
                            await getFileList();

                            resetForm();

                        }

                    } catch (err) {
                        console.error("❌ Error submitting form:", err);
                    }
                }}

                enableReinitialize
                innerRef={mainListFormikRef}
            >
                {formik => {

                    const {
                        values,
                        setFieldValue,
                        errors,
                        touched,
                        setFieldTouched,
                        handleSubmit,
                        validateForm,
                        setTouched,
                    } = formik;
                    const handleNextStep = async () => {
                        const formErrors = await validateForm();

                        setTouched({
                            file: true,
                            uploadType: true,
                        });

                        if (Object.keys(formErrors).length === 0) {

                            handleSubmit();
                        }
                    };

                    return (
                        <div className="w-full pb-[40px] pt-[40px] px-[100px] z940:px-[25px]">
                            {userKaryabiType === 4 ?
                                <div className="col-span-3 flex items-center bg-lightYellow p-[12px] border-mainYellow border-r-[4px] rounded-[5px]">
                                    <a href={samplePdf} download className="font-IRANYekanBold text-mainYellow  mr-1 cursor-pointer border-b border-dashed">دانلود کاربرگ دستورالعمل کاریابی دریایی</a>
                                </div>
                                : null
                            }
                            {!protest && editable && <p className="w-full text-[18px] font-IRANYekanExtra mb-[35px]">با توجه به نوع درخواست شما بارگذاری تمامی مدارک داخل لیست زیر اجباری است. ابتدا نوع فایل را  انتخاب کرده سپس فایل خود را آپلود کنید و بعد از هر آپلود دکمه ثبت را بزنید.</p>}
                            {protest && <div className='w-full bg-darkRed rounded-[10px] shadow-mainBlueButtonShadow p-[14px]'><p className="text-[15px] font-IRANYekanBold text-white">عکس پرسنلی بارگذاری شده وضوح و کیفیت کافی را ندارد لطفا آن را مجددا بارگذاری نمایید .</p></div>}


                            <div className="w-[80%] mx-auto px-[50px] d1690:px-0 d1690:w-[100%]">
                                {!protest && editable && <div className="w-[80%] md:w-full mb-[25px]">
                                    <MainInput2
                                        value={fileResData?.find(c => c?.id == values?.uploadType) || null}
                                        onChange={val => setFieldValue("uploadType", val.id)}
                                        defaultVal={values?.uploadType}
                                        label={'نوع فایل'}
                                        listBox={true}
                                        onClick={getFileList}
                                        listItems={fileResData}
                                        listBoxHolder={'انتخاب کنید'}
                                        error={touched.uploadType && errors.uploadType}
                                    />
                                </div>
                                }
                                {!protest && editable && <div className='w-full flex xs:flex-col md:justify-between items-center mb-[45px]'>
                                    <div className='md:w-full'>
                                        <UploadFile
                                            setFile={(f) => {
                                                setFieldValue("file", f || "");
                                            }}
                                        />
                                    </div>
                                    <button onClick={handleNextStep} className='h-[40px] w-[180px] xs:mt-4 flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow bg-mainOrange xs:mr-0 mr-4'>
                                        <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و ارسال</p>
                                    </button>

                                </div>
                                }
                                {isFile &&
                                    <div className="col-span-3 mt-[50px] ">
                                        <p className="text-[18px] font-IRANYekanExtra mb-[11px] px-[28px]">مدارک و مستندات بارگذاری شده</p>
                                        <div className="w-full px-[28px]"><DashboardTable1 data={tableData1} columns={tableColumns1} loading={getloading} /></div>
                                        {!protest && <div className='w-full mt-10 flex justify-end items-center'>
                                            <button onClick={() => navigate("/user/requestInformation/form")} className='h-[48px] px-[26px] rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                                                <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                                            </button>
                                            {editable ?
                                                <button
                                                    onClick={handleFinalSubmit}
                                                    disabled={loading}
                                                    className={`h-[48px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow`}
                                                >
                                                    <p className='text-[18px] text-white font-IRANYekanExtra'>
                                                        {loading ? "در حال ثبت..." : "ثبت نهایی"}
                                                    </p>
                                                </button>
                                                : null}

                                        </div>
                                        }
                                    </div>
                                }
                                {!isFile && !protest &&
                                    <div className='w-full flex flex-col items-center'>
                                        <div><NoData /></div>
                                        <p className='text-[20px] text-mainOrange font-IRANYekanExtra mt-4'>تاکنون هیچ فایلی بارگذاری نشده است !</p>
                                    </div>
                                }

                            </div>


                            {showSuccessModal && (

                                <MainModal
                                    big={false}
                                    setShowModal={setShowSuccessModal}
                                    text={

                                        <div className='flex flex-col items-center'>
                                            <div><MainSearch /></div>
                                            <p className='text-[18px] font-IRANYekanMedium mt-4'>درخواست شما با موفقیت ثبت شد !</p>
                                            <p className='text-[18px] font-IRANYekanMedium mt-1'>نتیجه‌ی بررسی این درخواست به شما اطلاع داده خواهد شد.</p>
                                        </div>
                                    }
                                    modalButton={
                                        <div className='w-full flex justify-center'>
                                            <button onClick={() => { setShowSuccessModal(false); navigate("/user/dashboard"); }} className='px-[23px] h-[48px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'>
                                                <p className='text-[18px] text-white font-IRANYekanExtra'>بازگشت به داشبورد</p>
                                            </button>
                                        </div>
                                    }

                                />
                            )
                            }

                            {showRejectReasonModal && (

                                <MainModal
                                    title={'مشاهده علت رد درخواست'}
                                    big={false}
                                    setShowModal={setShowRejectReasonModal}
                                    text={

                                        <div className='flex flex-col w-full'>
                                            <p className='text-[15px] font-IRANYekanMedium'>عکس پرسنلی وضوح و کیفیت لازم را ندارد.مجددا بارگذاری کنید.</p>
                                            <p className='text-[15px] font-IRANYekanBold mt-[20px] mb-2'>بارگذاری فایل</p>
                                            <div className='w-full'><UploadFile /></div>
                                            <div className='w-full flex justify-center'>
                                                <button onClick={() => setShowRejectReasonModal(false)} className='w-[145px] h-[48px] mt-12 bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'>
                                                    <p className='text-[18px] text-white font-IRANYekanExtra'>ارسال</p>
                                                </button>
                                            </div>
                                        </div>
                                    }


                                />
                            )
                            }
                            {showPicModal && (

                                <MainModal
                                    big={true}
                                    setShowModal={setShowPicModal}
                                    text={

                                        <div className='flex flex-col items-center'>
                                            {signPreview ? (
                                                <img
                                                    src={signPreview}
                                                    alt="فایل"
                                                    className="max-h-[200px] max-w-full object-contain border border-borderColor rounded-md p-2 bg-[#fafafa]"
                                                />
                                            ) : (
                                                <div className="w-[260px] h-[120px] flex items-center justify-center border border-dashed border-borderColor rounded-md bg-[#fafafa]">
                                                    <span className="text-[13px] font-IRANYekanMedium text-[#777]">
                                                        فایل ثبت نشده است.
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    }

                                />
                            )
                            }
                        </div>
                    );
                }}
            </Formik>
            {protest &&
                <div className='w-full border-t-[1px] mt-4 border-borderColor pt-6 px-[100px] pb-[40px]'>
                    <div className='w-full flex items-end justify-between'>
                        <div>
                            <p className='text-[18px] font-IRANYekanExtra'>مراحل طی شده</p>
                            <p className='text-[15px] font-IRANYekanMedium mt-2'>این درخواست در بازه‌ی مجاز برای ثبت اعتراض است. در صورت نیاز می‌توانید اعتراض خود را ثبت کنید.</p>
                        </div>
                        <button className='px-[22px] h-[48px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow flex justify-center items-center'>
                            <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت اعتراض</p>
                        </button>
                    </div>
                    <div className="w-full mt-5"><DashboardTable1 data={tableData2} columns={tableColumns2} loading={getloading} /></div>

                </div>
            }
        </>
    )
}

export default UserRequestInformationUploadDocumentsPage;
