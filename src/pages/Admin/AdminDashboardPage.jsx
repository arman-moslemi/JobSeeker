
import {SetadDashboardMainBox ,MainButton,SetadDashboardChart,MainNotificationPanel,MainLogTable} from "../../components"
import Analysis from "../../assets/icons/UserIcon/Analysis";
import Bell from "../../assets/icons/UserIcon/Bell";
import Lock from "../../assets/icons/UserIcon/Lock"
const AdminDashboardPage = () =>{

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
        },  {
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
    return(
        <div className="w-full pt-[32px] px-[23px]">
          <div className="w-full mt-6"><SetadDashboardMainBox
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
                mainComponent={< SetadDashboardChart />}/></div>
                 <div className="w-full grid grid-cols-6 gap-6 mt-6">
            <div className="col-span-3 h-full"><SetadDashboardMainBox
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
                
                mainComponent={< MainNotificationPanel items={notifications} />}/></div>
                            <div className="col-span-3 h-full"><SetadDashboardMainBox icon={<Lock />} title={'تاریخچه ورود به سامانه'} mainComponent={<MainLogTable data={logTableData} />} /></div>
   
            </div>
        </div>
    )
}

export default AdminDashboardPage;