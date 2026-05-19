import { DashboardTopBox, DashboardMainBox, DashboardMainMaper, DashboardTable1 } from "../../components";
import React, { useState, useEffect } from 'react';
import SheetOk from "../../assets/icons/UserIcon/SheetOk";
import SheetBack from "../../assets/icons/UserIcon/SheetBack";
import SheetPen from "../../assets/icons/UserIcon/SheetPen";
import SheetX from "../../assets/icons/UserIcon/SheetX";
import SheetQuestion from "../../assets/icons/UserIcon/SheetQuestion";
import SheetAttach from "../../assets/icons/UserIcon/SheetAttach";
import File2 from "../../assets/icons/UserIcon/File2";
import Message from "../../assets/icons/UserIcon/Message";
import Bell from "../../assets/icons/UserIcon/Bell";
import Lock from "../../assets/icons/UserIcon/Lock";
import Warn from "../../assets/icons/UserIcon/Warn";
import { axiosReq } from "../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import moment from "jalali-moment";
import Cookies from "universal-cookie";


const tableData2 = [
    {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32",
    },
    {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32",
    },
    {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32",
    },

];

const UserDashboardPage = () => {

    const [eterazLoading, setEterazLoading] = useState(true);
    const [eterazData, setEterazData] = useState([]);
    const [notificationLoading, setNotificationLoading] = useState(true);
    const [notificationData, setNotificationData] = useState([]);
    const [hisLoading, setHisLoading] = useState(true);
    const [hisData, setHisData] = useState([]);
    const [waitData, setWaitData] = useState([]);
    const [recentData, setRecentData] = useState([]);

    const getEterazData = async () => {
        setEterazLoading(true);
        try {
                                        const cookies = new Cookies();
                                                      const userNationalCode = cookies.get("userNationalCode");
            const response = await axiosReq("request/GetEterazByUserId?pageNumber=" + 1 + "&pageSize=" + 3 + "&karyabiTypeCo=" + 0 + "&vaziatCode=" + "" + "&startDate=" + "" + "&endDate=" + "" + "&nationalCode=" + userNationalCode + "&requestType=" + 0 + "&noeShakhsCo=" + 0, "get");
            console.log("Response from getTableData API:");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {

                const list = response?.data?.data?.data ?? [];
                const mapped = list.map((u, index) => ({
                    row: index + 1,
                    number: u.requestNumber,
                    requestType: u.requestType,
                    employmentType: u.karyabiType,
                    date: moment(u.insertDate).locale("fa").format("jYYYY/jMM/jDD"),
                    latestStatus: u.vaziatName,
                    view: u.idm,
                }));

                setEterazData(mapped);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
        finally {
            setEterazLoading(false);
        }
    };
    const getNotificationData = async () => {
        setNotificationLoading(true);
        try {
                const cookies = new Cookies();
            
            const response = await axiosReq("his/GetHisByUser?pageNumber=" + 1 + "&pageSize=" + 3 + "&vaziatCode=" + "" + "&startDate=" + "" + "&endDate=" + "" + "&nationalCode=" + cookies.get("userNationalCode") , "get");
            console.log("Response from getNotificationData API:");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {

                const list = response?.data?.data?.data ?? [];
                const mapped = list.map((u, index) => ({
                    title: u.vaziatName,
                    date: moment(u.dateIns).locale("fa").format("jYYYY/jMM/jDD"),
                }));

                setNotificationData(mapped);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
        finally {
            setNotificationLoading(false);
        }
    };
    const getHisData = async () => {
        setHisLoading(true);
        try {
            const cookies = new Cookies();
            const userNationalCode = cookies.get("userNationalCode");
            const response = await axiosReq(`his/GetUserHisDashboard/${userNationalCode}`, "get");
            console.log("Response from getHisData API:");
            console.log(response)

            if (response?.status === 200 || response?.status === 204) {

                const list = response?.data?.data?.wait ?? [];
                const list2 = response?.data?.data?.recent ?? [];
                const data2 = response?.data?.data;
                const mapped = list.map((u, index) => ({
                    number: u.requestNumber,
                    requestType: u.requestType,
                    employmentType: u.karyabiType,
                    date: moment(u.insertDate).locale("fa").format("jYYYY/jMM/jDD"),
                    idm: u.idm,
                }));
                const mapped2 = list2.map((u, index) => ({
                    number: u.requestNumber,
                    requestType: u.requestType,
                    employmentType: u.karyabiType,
                    date: u.insertDate,
                    idm: u.idm,

                }));

                setWaitData(mapped);
                setRecentData(mapped2);
                setHisData(data2);
            }

        } catch (error) {
            console.error("Error fetching user data:", error);
        }
        finally {
            setHisLoading(false);
        }
    };

    // const getUserLogin = async () => {
    //     if (adminLoginData) return;
    //     try {
    //         const res = await axiosReq("expert/GetAdminLogin", "get");
    //         if ((res?.status === 200 || res?.status === 204)) {
    //             const list = (res.data?.data ?? []).map((item) => ({
    //                 ip: item.ip || "-",
    //                 date: item.date,
    //                 time: item.time,
    //             }));

    //             setAdminLoginData(list);
    //         } else {
    //             console.warn("Unexpected API structure:", res);
    //         }
    //     } catch (err) {
    //         console.error("❌ Error fetching alerts:", err);
    //     }
    // };

    const data2 = eterazData.map((data, index) => ({
        id: data.number,
        title: data.requestType,
        type: data.employmentType,
        date: data.date,
        category: data.latestStatus,
    }));
    const tableData1 = notificationData.map((data, index) => ({
        title: data.title,
        date: <p className="text-mainBlue">{data.date}</p>,
    }));
    const data1 = recentData.map((data, index) => ({
        id: data.number,
        title: data.requestType,
        type: data.employmentType,
        date: data.date,
        idm: data.idm,
    }));
    const data3 = waitData.map((data, index) => ({
        id: data.number,
        title: data.requestType,
        type: data.employmentType,
        date: data.date,
        idm: data.idm,
    }));

    useEffect(() => {
        getEterazData();
        getNotificationData();
        getHisData();
    }, []);


    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full grid grid-cols-4 z940:grid-cols-2 xs:grid-cols-1 gap-6">
                <div className="col-span-1 h-[100px] bg-mainBlue rounded-[15px]"><DashboardTopBox title={'درخواست فعال'} number={hisData?.active} icon={<SheetOk />} /></div>
                <div className="col-span-1 h-[100px] bg-lightBlue rounded-[15px]"><DashboardTopBox title={'مجوز نیاز به تمدید'} number={hisData?.tamdid} icon={<SheetBack />} /></div>
                <div className="col-span-1 h-[100px] bg-mainYellow rounded-[15px]"><DashboardTopBox title={'اعلام نقص شده'} number={hisData?.defect} icon={<SheetPen />} /></div>
                <div className="col-span-1 h-[100px] bg-mainOrange rounded-[15px]"><DashboardTopBox title={'درخواست رد شده'} number={hisData?.reject} icon={<SheetX />} /></div>
            </div>
            <div className="w-full mt-6"><DashboardMainBox icon={<SheetQuestion />} title={'درخواست‌های در انتظار تکمیل مدارک'} mainComponent={<DashboardMainMaper mainComponentName={'DashboardApplicationsAwaitingCompletionOfDocument'} mainData={data3} />} /></div>
            <div className="w-full mt-6"><DashboardMainBox icon={<SheetAttach />} title={'درخواست‌های اخیر'} mainComponent={<DashboardMainMaper mainComponentName={'DashboardRequestRow'} mainData={data1} />} /></div>
            <div className="w-full grid grid-cols-5 gap-6 mt-6">
                <div className="col-span-3 z940:col-span-5 h-full"><DashboardMainBox icon={<Bell width={24} color={"#F6AE2D"} />} title={'اعلانات و هشدارها'} mainComponent={<DashboardTable1 data={tableData1} noDataComponent={<div className="flex flex-col items-center justify-center"><Warn /><p className="font-IRANYekanBold text-[15px] mt-2">تاکنون اعلان یا هشداری برای شما ثبت نشده است !</p></div>} />} /></div>
                <div className="col-span-2 z940:col-span-5 h-full"><DashboardMainBox icon={<Lock />} title={'تاریخچه ورود به سامانه'} mainComponent={<DashboardTable1 data={tableData2} />} /></div>

            </div>
            <div className="w-full mt-6"><DashboardMainBox icon={<File2 width={22} bold={3} color={"#F6AE2D"} />} title={'اعتراضات ثبت شده'} mainComponent={<DashboardMainMaper mainComponentName={'DashboardProtestRow'} mainData={data2} />} /></div>
            {/* <div className="w-full mt-6"><DashboardMainBox icon={<Message width={23} bold={3} color={"#F6AE2D"} />} title={'تیکت‌ها و پشتیبانی'} mainComponent={<DashboardMainMaper mainComponentName={'DashboardSupportRow'} mainData={data1} />} buttonComponent={<button className="h-[48px] bg-mainBlue px-4 flex justify-center items-center rounded-[5px] shadow-mainBlueButtonShadow "><p className="text-[24px] text-white font-IRANYekanExtra ml-2">+</p><p className="text-[18px] text-white font-IRANYekanExtra">افزودن تیکت</p></button>} /></div> */}
        </div>
    )
}

export default UserDashboardPage;