import React, { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import Down from "../../../assets/icons/UserIcon/Down";
import Up from "../../../assets/icons/UserIcon/Up";
import Ok from '../../../assets/icons/UserIcon/Ok';
import Warning from '../../../assets/icons/UserIcon/Warning';
import NotOk from '../../../assets/icons/UserIcon/NotOk';
import { DashboardTable1 } from "../../../components";
import { axiosReq } from "../../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import moment from "jalali-moment";


const tableColumns1 = [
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
    },
    {
        name: 'Operation',
        title: <div className='w-full flex justify-end pl-7'><p className='text-[18px] font-IRANYekanExtra'>عملیات</p></div>,
    },

];



const DashboardRequestRow = ({ mainData }) => {

    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [tableLoading, setTableLoading] = useState(true);
    const [tableData, setTableData] = useState([]);

    const getTableData = async () => {
        setTableLoading(true);
        try {
            const response = await axiosReq("his/GetHisByIdm?pageNumber=" + 1 + "&pageSize=" + 20 + "&vaziatCode=" + "" + "&startDate=" + "" + "&endDate=" + "" + "&id=" + mainData.idm, "get");
            console.log("Response from getNotificationData API:");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {

                const list = response?.data?.data?.data ?? [];
                const mapped = list.map((u, index) => ({
                    title: u.vaziatName,
                    date: moment(u.dateIns).locale("fa").format("jYYYY/jMM/jDD"),
                    status: u.info,
                    vaziatCo: u.vaziatCo,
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

    const tableData4 = [
        {
            title: <p className="text-[15px] font-IRANYekanMedium">بررسی اولیه مدارک</p>,
            date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
            status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,
            Operation: <div className='w-full flex justify-end pl-[38px]'><p className="text-[15px] font-IRANYekanMedium">-----</p></div>,

        },
        {
            title: <p className="text-[15px] font-IRANYekanMedium">ارسال دعوت‌نامه برای هیئت استانی</p>,
            date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
            status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightGreen flex justify-center items-center'><Ok /></div></div>,
            Operation: <div className='w-full flex justify-end pl-[38px]'><p className="text-[15px] font-IRANYekanMedium">-----</p></div>,

        },
        {
            title: <p className="text-[15px] font-IRANYekanMedium">بررسی قبض مالیاتی</p>,
            date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
            status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightYellow flex justify-center items-center'><Warning /></div></div>,
            Operation: <div className='w-full flex justify-end pl-[38px]'><p className="text-[15px] font-IRANYekanMedium">-----</p></div>,

        },
        {
            title: <p className="text-[15px] font-IRANYekanMedium">درخواست شما رد شد.</p>,
            date: <p className="text-[15px] font-IRANYekanMedium">1404/05/02</p>,
            status: <div className='w-full flex justify-center'><div className='w-[30px] h-[30px] rounded-full bg-lightRed flex justify-center items-center'><NotOk /></div></div>,
            Operation: <div className='w-full flex justify-end '><button className='py-1 px-[12px] flex justify-center items-center bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow ' ><p className='text-[15px] text-white font-IRANYekanBold'>تکمیل مدارک</p></button></div>,

        },

    ];

    const tableData1 = tableData.map((data, index) => ({
        title: <p className="text-[15px] font-IRANYekanMedium">{data.title}</p>,
        date: <p className="text-[15px] font-IRANYekanMedium">{data.date}</p>,
        status: <p className="text-[15px] font-IRANYekanMedium">{data.status}</p>,
        Operation: <div className='w-full'>{data.vaziatCo == 'D91' || data.vaziatCo == 'K91' ?
            <div className='w-full flex justify-end '><button onClick={() => navigate(`/user/requestInformation/personal`)} className='py-1 px-[12px] flex justify-center items-center bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow ' ><p className='text-[15px] text-white font-IRANYekanBold'>تکمیل مدارک</p></button></div>
            : data.vaziatCo == 'D051' || data.vaziatCo == 'K051' ?
                <div className='w-full flex justify-end '><button onClick={() => navigate(`/user/requestInformation/employment`)} className='py-1 px-[12px] flex justify-center items-center bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow ' ><p className='text-[15px] text-white font-IRANYekanBold'>تکمیل مدارک</p></button></div>
                : data.vaziatCo == 'D065' || data.vaziatCo == 'K065' ?
                    <div className='w-full flex justify-end '><button onClick={() => navigate(`/user/requestInformation/uploadDocuments`)} className='py-1 px-[12px] flex justify-center items-center bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow ' ><p className='text-[15px] text-white font-IRANYekanBold'>بارگذاری قبض مالیاتی</p></button></div>
                    : data.vaziatCo == 'k055' ?
                        <div className='w-full flex justify-end '><button onClick={() => navigate(`/user/requestInformation/uploadDocuments`)} className='py-1 px-[12px] flex justify-center items-center bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow ' ><p className='text-[15px] text-white font-IRANYekanBold'>بارگذاری ضمانت بانکی</p></button></div>
                        : <div className='w-full flex justify-end pl-[38px]'><p className="text-[15px] font-IRANYekanMedium">-----</p></div>
        }</div>,
    }));

    useEffect(() => {
        getTableData();
    }, []);




    return (
        <div className="w-full rounded-[15px] shadow-lightBlueShadow2 flex-col items-center overflow-x-auto ">
            <div className="w-full grid grid-cols-6 gap-3 py-[26px] px-5 min-w-[750px]">
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.id}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.title}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.type}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.category}</p>
                <p className="text-[17px] flex items-center font-IRANYekanMedium col-span-1">{mainData.date}</p>
                <div className="col-span-1 flex items-center justify-end sm:justify-center">
                    <button
                        onClick={() => setOpen(prev => !prev)}
                        className="h-[20px] px-2 flex justify-center items-center"
                    >
                        {open ? <Up /> : <Down />}
                    </button>
                </div>

            </div>
            {open && <div className="border-t-[1px] px-10 z940:px-2 border-borderGray flex flex-col items-center min-w-[750px] ">
                <div className='mt-10 z940:mt-2 z940:mb-2 mb-[22px] max-h-[420px] overflow-y-scroll w-full'><DashboardTable1 data={tableData1} columns={tableColumns1} /></div>
                <button

                    onClick={() => navigate(`/user/requestInformation/personal?edit=${mainData.idm}`)}
                    className='flex justify-center items-center px-[9px] py-[9px] bg-mainBlue rounded-[5px] shadow-mainBlueButtonShadow mb-[24px]'>
                    <p className='text-[18px] z940:text-[16px] text-white font-IRANYekanExtra'>مشاهده درخواست</p>
                </button>

            </div>}
        </div>
    )
}

export default DashboardRequestRow;