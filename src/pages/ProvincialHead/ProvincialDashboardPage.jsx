import { useState, useEffect, useMemo } from "react";
import Cookies from "universal-cookie";
import { axiosReq } from "../../commons/axiosReq";
import { OrbitProgress } from 'react-loading-indicators';
import SheetOk from "../../assets/icons/UserIcon/SheetOk";
import SheetBack from "../../assets/icons/UserIcon/SheetBack";
import SheetPen from "../../assets/icons/UserIcon/SheetPen";
import SheetX from "../../assets/icons/UserIcon/SheetX";
import Analysis from "../../assets/icons/UserIcon/Analysis";
import Bell from "../../assets/icons/UserIcon/Bell";
import Lock from "../../assets/icons/UserIcon/Lock";
import moment from 'jalali-moment';

import { MainNotificationPanel, DashboardTopBox, ProvincialHeadDashboardMainBox, MainButton, ProvincialDashboardChart, MainRequestCard, MainLogTable, MainModal } from "../../components";
import ExportExcel from "../../components/Setad/ExcelExportModal";
const notifications = [
    {
        id: 1,
        datetime: "12:53 - 1404/08/02",
        content:
            "سامانه از ساعت ۲۰ الی ۲۲ به منظور به‌روزرسانی موقتاً در دسترس نخواهد بود.",
    },
    {
        id: 2,
        datetime: "09:30 - 1404/08/01",
        content:
            "نسخه جدید سامانه با امکانات گزارش‌گیری پیشرفته منتشر شد. لطفاً راهنمای استفاده را مطالعه کنیataد.",
    },
];
const logTableData = [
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
    }, {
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

const stateCoList = [
    { id: 1, name: "همه" },
    { id: 2, name: "مجوز های صادر شده" },

];



const ProvincialDashboardPage = ({ mainRole }) => {
    const [provincesResData, setProvincesResData] = useState(null);
    const [dashboardCountData, setDashboardCountData] = useState(null);
    const [noticesData, setNoticesData] = useState(null);
    const [adminLoginData, setAdminLoginData] = useState(null);
    const [data, setData] = useState(true);
    const [loading, setLoading] = useState(true);
    const [tableLoading, setTableLoading] = useState([]);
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
        stateCo: "",
    });
    const updateFilter = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value,
        }));
    };

    useEffect(() => {
        getTableData();
        getProvincesList();
        getDashboardCountList();
        getNotices();
        getAdminLogin();
        getDeadlineCount();
    }, [filters]);


    const cookies = new Cookies();

    const getDeadlineCount = async () => {
        try {
            const warningRes = await axiosReq("expert/NearDeadlineCount", "get");

            if (warningRes?.status === 200 || warningRes?.status === 204) {
                const data = warningRes?.data?.data;

                // ذخیره در Cookie
                cookies.set("alertNearDeadline", data?.nearDeadline ?? 0, { path: "/" });
                cookies.set("alertNewDakheli", data?.newDakheli ?? 0, { path: "/" });
                cookies.set("alertNewKhareji", data?.newKhareji ?? 0, { path: "/" });

                console.log("Saved to cookies");
            } else {
                console.warn("Unexpected API structure:", warningRes);
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };



    const getTableData = async () => {
        setTableLoading(true);
        try {
            var noe = filters.noeShakhsCo ? filters.noeShakhsCo : "";
            if (mainRole === "setad") {
                var ostan = filters.city ? filters.city : "9800000000";
                // const response = await axiosReq("setad/GetSetadDashboardChart?ostan=" + ostan + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate, "get");

                const response = await axiosReq("setad/GetSetadDashboardChart?ostan=" + ostan + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate, "get");
                console.log("Response from getTableData API:");
                console.log(response?.data?.data);

                if (response?.status === 200 || response?.status === 204) {
                    const list = response?.data?.data ?? [];
                    setData(list);

                }
            }
            else if (mainRole === "admin") {
                var ostan = filters.city ? filters.city : "9800000000";
                var vaz = filters.stateCo === 2 ? "080" : "";
                // const response = await axiosReq("setad/GetSetadDashboardChart?ostan=" + ostan + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate, "get");

                const response = await axiosReq("setad/GetSetadDashboardChart?ostan=" + ostan + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate + "&vaz=" + vaz, "get");
                console.log("Response from getTableData API:");
                console.log(response?.data?.data)

                if (response?.status === 200 || response?.status === 204) {
                    const list = response?.data?.data ?? [];
                    setData(list);

                }
            }
            else {
                const response = await axiosReq("expert/GetExpertDashboardChart?shahrestan=" + filters.city + "&startDate=" + filters.fromDate + "&endDate=" + filters.toDate, "get");
                console.log("Response from getTableData API:");
                console.log(response?.data?.data)

                if (response?.status === 200 || response?.status === 204) {
                    const list = response?.data?.data ?? [];
                    setData(list);

                }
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
            const cookies = new Cookies();
            const ostanCode = cookies.get("ostanCode");
            if (mainRole === "setad" || mainRole === "admin") {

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
            }
            else {
                const res = await axiosReq(`baseInfo/GetCitiesByOstan/${ostanCode}`, "get");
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
            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };


    const getDashboardCountList = async () => {
        if (dashboardCountData) return;
        try {
            if (mainRole === "setad" || mainRole === "admin") {
                const res = await axiosReq("setad/GetSetadDashboardCount", "get");
                if ((res?.status === 200 || res?.status === 204)) {

                    setDashboardCountData(res.data?.data);
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            }
            else {
                const res = await axiosReq("expert/GetExpertDashboardCount", "get");
                if ((res?.status === 200 || res?.status === 204)) {

                    setDashboardCountData(res.data?.data);
                } else {
                    console.warn("Unexpected API structure:", res);
                }

            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const getNotices = async () => {
        if (noticesData) return;
        try {
            if (mainRole === "setad" || mainRole === "admin") {
                const res = await axiosReq("setad/GetNotices", "get");
                if ((res?.status === 200 || res?.status === 204)) {
                    console.log("res");
                    console.log(res.data?.data);
                    setNoticesData(res.data?.data);
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            }
            else {
                const res = await axiosReq("expert/GetNotices", "get");
                if ((res?.status === 200 || res?.status === 204)) {
                    console.log("res");
                    console.log(res.data?.data);
                    setNoticesData(res.data?.data);
                } else {
                    console.warn("Unexpected API structure:", res);
                }

            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };

    const getAdminLogin = async () => {
        if (adminLoginData) return;
        try {
            if (mainRole === "setad" || mainRole === "admin") {
                const res = await axiosReq("setad/GetAdminLogin", "get");
                if ((res?.status === 200 || res?.status === 204)) {
                    const list = (res.data?.data ?? []).map((item) => ({
                        ip: item.ip || "-",
                        date: item.date
                            ? moment(item.date, ["M/D/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"], "en")
                                .locale("fa")
                                .format("jYYYY/jMM/jDD")
                            : "-",
                        time: moment(item.time, "h:mm A").locale("fa").format("HH:mm")
                    }));

                    setAdminLoginData(list);
                } else {
                    console.warn("Unexpected API structure:", res);
                }
            }
            else {
                const res = await axiosReq("expert/GetAdminLogin", "get");
                if ((res?.status === 200 || res?.status === 204)) {
                    const list = (res.data?.data ?? []).map((item) => ({
                        ip: item.ip || "-",
                        date: item.date
                            ? moment(item.date, ["M/D/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"], "en")
                                .locale("fa")
                                .format("jYYYY/jMM/jDD")
                            : "-",
                        time: moment(item.time, "h:mm A").locale("fa").format("HH:mm")
                    }));

                    setAdminLoginData(list);
                } else {
                    console.warn("Unexpected API structure:", res);
                }

            }
        } catch (err) {
            console.error("❌ Error fetching alerts:", err);
        }
    };
    const exportUrl = useMemo(() => {
        var ostan = filters.city ? filters.city : "9800000000";
        var urll = (mainRole === "setad" || mainRole === "admin") ? "setad/GetSetadDashboardChart" : "expert/GetExpertDashboardChart";
        return (
            // "expert/GetExpertDashboardChart?shahrestan=" + filters.city +
            urll + "?ostan=" + ostan +
            "&startDate=" + filters.fromDate +
            "&endDate=" + filters.toDate +
            "&pageNumber=" + 1 +
            "&pageSize=" + 100000
        );
    }, [

        filters.fromDate, filters.toDate, filters.requestType,
        filters.ostan

    ]);

    return (
        <div className="w-full pt-[32px] px-[23px]">
            {mainRole === "daryayi" ? null
                :
                <div className="w-full grid grid-cols-4 z940:grid-cols-2 xs:grid-cols-1 gap-6">
                    <div className="col-span-1 h-[100px] bg-mainBlue rounded-[15px]"><DashboardTopBox title={'درخواست جدید'} number={dashboardCountData?.newRequests} icon={< SheetOk />} /></div>
                    <div className="col-span-1 h-[100px] bg-lightBlue rounded-[15px]"><DashboardTopBox title={'کاریابی داخلی'} number={dashboardCountData?.dakheli} icon={< SheetBack />} /></div>
                    <div className="col-span-1 h-[100px] bg-mainYellow rounded-[15px]"><DashboardTopBox title={'کاریابی خارجی'} number={dashboardCountData?.khareji} icon={< SheetPen />} /></div>
                    <div className="col-span-1 h-[100px] bg-mainOrange rounded-[15px]"><DashboardTopBox title={'درخواست رد شده'} number={dashboardCountData?.rad} icon={< SheetX />} /></div>
                </div>
            }
            {tableLoading ?
                <div className='w-full flex justify-center mt-7 bg-white'><OrbitProgress variant="dotted" color="#33658A" size="medium" text="" textColor="" /></div>
                :
                <div className="w-full mt-6"><ProvincialHeadDashboardMainBox
                    icon={< Analysis width={
                        24
                    }
                        bold={
                            3
                        }
                        color={
                            "#F6AE2D"
                        } />}

                    title={mainRole === "setad" || mainRole === "admin" ? "گزارش نموداری کاریابی‌ها" : "گزارش نموداری کاریابی‌های استان"}
                    buttonComponent={< MainButton onClick={() => setExcelOpen(true)} label="گزارش‌گیری" icon={< Analysis color={
                        "#86BBD8"
                    } />
                    } />}
                    mainComponent={< ProvincialDashboardChart mainRole={mainRole} updateFilter={updateFilter} provincesResData={provincesResData} stateCoList={stateCoList} filterss={filters} data={data} />} /></div>
            }
            {mainRole === "setad" || mainRole === "daryayi" || mainRole === "admin" ? null
                :
                <div className="grid grid-cols-2 h800:grid-cols-1 gap-5 mt-5">
                    <div className="col-span-1">
                        {dashboardCountData?.dakheli && dashboardCountData?.khareji ? <MainRequestCard
                            title="تعداد درخواست کاریابی داخلی"
                            subtitle={"تعداد پرونده :  " + dashboardCountData?.dakheli + "عدد"}
                            icon={< SheetOk />}
                            circleColor="bg-mainOrange"
                            buttonLabel="مدیریت درخواست‌ها"
                            buttonHref={mainRole === "security" ? "/security/internal/dashboard" : mainRole === "daryayi" ? "/daryayi/internal/dashboard" : "/provincial/internal/dashboard"}
                        />
                            : null}

                    </div>
                    <div className="col-span-1">
                        {dashboardCountData?.dakheli && dashboardCountData?.khareji ? <MainRequestCard
                            title="تعداد درخواست کاریابی خارجی"
                            subtitle={"تعداد پرونده :  " + dashboardCountData?.khareji + "عدد"}
                            icon={< SheetOk />}
                            circleColor="bg-mainYellow"
                            buttonLabel="مدیریت درخواست‌ها"
                            buttonHref={mainRole === "security" ? "/security/external/dashboard" : mainRole === "daryayi" ? "/daryayi/external/dashboard" : "/provincial/external/dashboard"}
                        />
                            : null}
                    </div>
                </div>
            }
            <div className="w-full grid grid-cols-5 gap-6 mt-6">
                <div className="col-span-3 z940:col-span-5 h-full"><ProvincialHeadDashboardMainBox
                    icon={< Bell width={
                        24
                    }
                        bold={
                            3
                        }
                        color={
                            "#F6AE2D"
                        } />}
                    title={'اطلاعیه‌های سامانه'}

                    mainComponent={< MainNotificationPanel items={notifications} />} /></div>
                <div className="col-span-2 z940:col-span-5 h-full"><ProvincialHeadDashboardMainBox icon={<Lock />} title={'تاریخچه ورود به سامانه'} mainComponent={<MainLogTable data={adminLoginData} />} /></div>

            </div>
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

export default ProvincialDashboardPage;