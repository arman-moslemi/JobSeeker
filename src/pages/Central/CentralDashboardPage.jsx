
import {
    DashboardTopBox,
    DashboardMainBox,
    MainNotificationPanel,
    MainButton,
    MainLogTable,
    CentralDashboardChart,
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
const CentralDashboardPage = () =>{

    return(
        <div className="w-full pt-[32px] px-[23px]">
        <div className="w-full grid grid-cols-4 gap-6">
            <div className="col-span-1 h-[100px] bg-mainBlue rounded-[15px]"><DashboardTopBox
                title={'کل اعتراضات ثبت شده'}
                number={'5'}
                icon={< SheetOk />}/></div>
            <div className="col-span-1 h-[100px] bg-lightBlue rounded-[15px]"><DashboardTopBox
                title={'اعتراضات پاسخ‌داده شده'}
                number={'5'}
                icon={< SheetBack />}/></div>
            <div className="col-span-1 h-[100px] bg-mainYellow rounded-[15px]"><DashboardTopBox
                title={'اعتراضات کاریابی داخلی'}
                number={'5'}
                icon={< SheetOk />}/></div>
            <div className="col-span-1 h-[100px] bg-mainOrange rounded-[15px]"><DashboardTopBox
                title={'اعتراضات کاریابی خارجی'}
                number={'5'}
                icon={< SheetBack />}/></div>
        </div>
        <div className="w-full mt-6"><DashboardMainBox
            icon={< Analysis width = {
        24
    }
    bold = {
        3
    }
    color = {
        "#F6AE2D"
    } />}
            title={'گزارش نموداری'}
            buttonComponent={< MainButton label = "گزارش‌گیری" icon = { < Analysis color = {
            "#86BBD8"
        } />
    } />}
            mainComponent={< CentralDashboardChart />}/></div>
            
        <div className="w-full grid grid-cols-5 gap-6 mt-6">
            <div className="col-span-3 h-full"><DashboardMainBox
                icon={< Bell width = {
        24
    }
    bold = {
        3
    }
    color = {
        "#F6AE2D"
    } />}
                title={'اطلاعیه‌های سامانه'}
                mainComponent={< MainNotificationPanel items = {
        notifications
    } />}/></div>
            <div className="col-span-2 h-full"><DashboardMainBox
                icon={< Lock />}
                title={'تاریخچه ورود به سامانه'}
                mainComponent={< MainLogTable data = {
        logTableData
    } />}/></div>

        </div>
    </div>
    )
}

export default CentralDashboardPage;