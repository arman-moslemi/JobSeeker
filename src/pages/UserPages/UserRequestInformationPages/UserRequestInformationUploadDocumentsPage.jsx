import React, { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { MainInput2, MainRadioInput, DashboardTable1, UploadFile, MainModal } from "../../../components";
import NoData from '../../../assets/icons/UserIcon/NoData';
import Download from '../../../assets/icons/UserIcon/Download';
import Eye from '../../../assets/icons/UserIcon/Eye';
import MainSearch from '../../../assets/icons/UserIcon/MainSearch';
import Ok from '../../../assets/icons/UserIcon/Ok';
import Warning from '../../../assets/icons/UserIcon/Warning';
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { axiosReq } from "../../../commons/axiosReq";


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

    const getFileList = async () => {
        if (fileResData) return;
        try {
            const res = await axiosReq("baseInfo/GetUploadTypes", "get");
            if ((res?.status === 200 || res?.status === 204)) {
                var prov = [];
                res.data.data.forEach(item => {

                    prov.push({ id: item.code, name: item.title })
                });
                setFileResData(prov);
                console.log(res.data.data);
            } else {
                console.warn("Unexpected API structure:", res);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const tableData1 = [
        {
            name: <>{protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">Pic.png</p>
                : <p className="text-[14px] font-IRANYekanMedium">Pic.png</p>
            }</>,
            type: <> {protest ? <p className="text-[14px] text-mainOrange font-IRANYekanMedium">عکس پرسنلی 4*3</p>
                : <p className="text-[14px] font-IRANYekanMedium">عکس پرسنلی 4*3</p>
            } </>,
            Operation: <> {protest ? <div className='flex justify-end items-center'><button onClick={() => setShowRejectReasonModal(true)} className='px-[7px] h-[26px] bg-mainOrange rounded-[5px] flex justify-center items-center'><p className='text-[14px] text-white font-IRANYekanMedium'>مشاهده علت و بارگزاری مجدد</p></button></div>
                : <div className='flex justify-end items-center pl-[46px]'><button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button><button className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Eye color={'#F6AE2D'} /></button></div>
            }</>,
        },
        {
            name: <p className="text-[14px] font-IRANYekanMedium">اساسنامه.pdf</p>,
            type: <p className="text-[14px] font-IRANYekanMedium">اساسنامه شرکت</p>,
            Operation: <div className='flex justify-end items-center pl-[46px]'>
                <button className='w-[30px] h-[30px] rounded-full bg-lightBlue flex justify-center items-center ml-[6px]'><Download /></button>
            </div>,
        }
    ];

    return (
        <>
            <div className="w-full pb-[40px] pt-[40px] px-[100px] z940:px-[25px]">
                {!protest && <p className="w-full text-[18px] font-IRANYekanExtra mb-[35px]">با توجه به نوع درخواست شما بارگزاری تمامی مدارک داخل لیست زیر اجباری است. ابتدا نوع فایل را  انتخاب کرده سپس فایل خود را آپلود کنید و بعد از هر آپلود دکمه ثبت را بزنید.</p>}
                {protest && <div className='w-full bg-darkRed rounded-[10px] shadow-mainBlueButtonShadow p-[14px]'><p className="text-[15px] font-IRANYekanBold text-white">عکس پرسنلی بارگزاری شده وضوح و کیفیت کافی را ندارد لطفا آن را مجددا بارگزاری نمایید .</p></div>}
                <div className="w-[80%] mx-auto px-[50px] d1690:px-0 d1690:w-[100%]">
                    {!protest && <div className="w-[80%] md:w-full mb-[25px]">
                        <MainInput2
                            label={'نوع فایل'}
                            listBox={true}
                            onClick={getFileList}
                            // value={mainListFormik.values.province}
                            // onChange={val => mainListFormik.setFieldValue("province", val)}
                            // onBlur={() => mainListFormik.setFieldTouched("province", true)}
                            // error={mainListFormik.touched.province && mainListFormik.errors.province}
                            listItems={fileResData}
                            listBoxHolder={'انتخاب کنید'}
                        />
                    </div>
                    }
                    {!protest && <div className='w-full flex xs:flex-col md:justify-between items-center mb-[45px]'>
                        <div className='md:w-full'><UploadFile /></div>
                        <button className='h-[40px] w-[180px] xs:mt-4 flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow bg-mainOrange xs:mr-0 mr-4'>
                            <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت و ارسال</p>
                        </button>

                    </div>
                    }
                    {isFile &&
                        <div className="col-span-3 mt-[50px] ">
                            <p className="text-[18px] font-IRANYekanExtra mb-[11px] px-[28px]">مدارک و مستندات بارگزاری شده</p>
                            <div className="w-full px-[28px]"><DashboardTable1 data={tableData1} columns={tableColumns1} /></div>
                            {!protest && <div className='w-full mt-10 flex justify-end items-center'>
                                <button onClick={() => navigate("/user/requestInformation/employment")} className='h-[48px] px-[26px] rounded-[5px] bg-lightBlue shadow-mainBlueButtonShadow ml-2'>
                                    <p className='text-[18px] text-white font-IRANYekanExtra'>گام قبلی</p>
                                </button>
                                <button onClick={() => setShowSuccessModal(true)} className='h-[48px] px-[26px] rounded-[5px] bg-mainBlue shadow-mainBlueButtonShadow'>
                                    <p className='text-[18px] text-white font-IRANYekanExtra'>ثبت نهایی</p>
                                </button>

                            </div>
                            }
                        </div>
                    }
                    {!isFile && !protest &&
                        <div className='w-full flex flex-col items-center'>
                            <div><NoData /></div>
                            <p className='text-[20px] text-mainOrange font-IRANYekanExtra mt-4'>تاکنون هیچ فایلی بارگزاری نشده است !</p>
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
                                <p className='text-[15px] font-IRANYekanMedium'>عکس پرسنلی وضوح و کیفیت لازم را ندارد.مجددا بارگزاری کنید.</p>
                                <p className='text-[15px] font-IRANYekanBold mt-[20px] mb-2'>بارگزاری فایل</p>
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

            </div>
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
                    <div className="w-full mt-5"><DashboardTable1 data={tableData2} columns={tableColumns2} /></div>

                </div>
            }
        </>
    )
}

export default UserRequestInformationUploadDocumentsPage;