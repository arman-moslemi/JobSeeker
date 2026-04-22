import {
    DashboardTopBox,
    DashboardMainBox,
    MainNotificationPanel,
    MainButton,
    MainLogTable,
    SecurityDashboardChart,
    MainRequestCard
} from "../../components"
import SheetOk from "../../assets/icons/UserIcon/SheetOk";
import SheetBack from "../../assets/icons/UserIcon/SheetBack";
import Bell from "../../assets/icons/UserIcon/Bell";
import Lock from "../../assets/icons/UserIcon/Lock";
import Analysis from "../../assets/icons/UserIcon/Analysis";
const notifications = [
    {
        id: 1,
        datetime: "12:53 - 1404/08/02",
        content: "سامانه از ساعت ۲۰ الی ۲۲ به منظور به‌روزرسانی موقتاً در دسترس نخواهد بود."
    }, {
        id: 2,
        datetime: "09:30 - 1404/08/01",
        content: "نسخه جدید سامانه با امکانات گزارش‌گیری پیشرفته منتشر شد. لطفاً راهنمای استفاده ر" +
            "ا مطالعه کنیataد."
    }
];
const logTableData = [
    {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }, {
        ip: "192.178.1.1",
        date: "1404/08/02",
        time: "12:32"
    }
];
const SecurityDashboardPage = () => {
    return (
        <div className="w-full pt-[32px] px-[23px]">
            <div className="w-full grid grid-cols-4 lg:grid-cols-2 c550:grid-cols-1 gap-6">
                <div className="col-span-1 h-[100px] bg-mainBlue rounded-[15px]"><DashboardTopBox
                    title={'درخواست جدید صدور مجوز داخلی'}
                    number={'5'}
                    icon={< SheetOk />} /></div>
                <div className="col-span-1 h-[100px] bg-lightBlue rounded-[15px]"><DashboardTopBox
                    title={'درخواست جدید تمدید مجوز داخلی'}
                    number={'5'}
                    icon={< SheetBack />} /></div>
                <div className="col-span-1 h-[100px] bg-mainYellow rounded-[15px]"><DashboardTopBox
                    title={'درخواست جدید صدور مجوز خارجی'}
                    number={'5'}
                    icon={< SheetOk />} /></div>
                <div className="col-span-1 h-[100px] bg-mainOrange rounded-[15px]"><DashboardTopBox
                    title={'درخواست جدید تمدید مجوز خارجی'}
                    number={'5'}
                    icon={< SheetBack />} /></div>
            </div>
            <div className="w-full mt-6"><DashboardMainBox
                icon={< Analysis width={
                    24
                }
                    bold={
                        3
                    }
                    color={
                        "#F6AE2D"
                    } />}
                title={'گزارش نموداری'}
                buttonComponent={< MainButton label="گزارش‌گیری" icon={< Analysis color={
                    "#86BBD8"
                } />
                } />}
                mainComponent={< SecurityDashboardChart />} /></div>
            <div className="grid grid-cols-2 md:grid-cols-1 gap-5 mt-5">
                <div className="col-span-1">
                    <MainRequestCard
                        title="تعداد درخواست کاریابی داخلی"
                        subtitle="تعداد پرونده : ۲۵ عدد"
                        icon={< SheetOk />}
                        circleColor="bg-mainOrange"
                        buttonLabel="مدیریت درخواست‌ها"
                        buttonHref="/security/internalRequest" />

                </div>
                <div className="col-span-1">
                    <MainRequestCard
                        title="تعداد درخواست کاریابی خارجی"
                        subtitle="تعداد پرونده : 55 عدد"
                        icon={< SheetOk />}
                        circleColor="bg-mainYellow"
                        buttonLabel="مدیریت درخواست‌ها"
                        buttonHref="/security/internalRequest" />
                </div>
            </div>
            <div className="w-full grid grid-cols-5  gap-6 mt-6">
                <div className="col-span-3 lg:col-span-5 h-full"><DashboardMainBox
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
                    mainComponent={< MainNotificationPanel items={
                        notifications
                    } />} /></div>
                <div className="col-span-2 lg:col-span-5 h-full"><DashboardMainBox
                    icon={< Lock />}
                    title={'تاریخچه ورود به سامانه'}
                    mainComponent={< MainLogTable data={
                        logTableData
                    } />} /></div>

            </div>
        </div>
    )
}

export default SecurityDashboardPage;