
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Bell from "../../../assets/icons/UserIcon/Bell";
import Person from "../../../assets/icons/UserIcon/Person";
import Down from "../../../assets/icons/UserIcon/Down";
import More from "../../../assets/icons/UserIcon/More";
const AdminTopBar = ({ setIsOpen }) => {

    const [currentTime, setCurrentTime] = useState("");
    const [currentDate, setCurrentDate] = useState("");


    const location = useLocation();
    const isActive = (path) => location.pathname === path;


    useEffect(() => {

        const updateTime = () => {
            const now = new Date();
            const options = { timeZone: "Asia/Tehran", hour12: false };
            const timeFormatter = new Intl.DateTimeFormat("fa-IR", {
                ...options,
                hour: "2-digit",
                minute: "2-digit",
            });
            const dateFormatter = new Intl.DateTimeFormat("fa-IR", {
                ...options,
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
            });

            setCurrentTime(timeFormatter.format(now));
            setCurrentDate(dateFormatter.format(now));
        };


        updateTime();
        const intervalId = setInterval(updateTime, 1000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="w-full h-[80px] px-6 flex justify-between items-center bg-white">
            <div className="flex w-full justify-start items-center sm:mt-2">
                <div onClick={() => setIsOpen(true)} className="hidden cursor-pointer b1115:flex pl-3"><More /></div>
                {isActive("/admin/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">داشبورد</p>)}
                {isActive("/admin/setadUsers") && (<p className="text-[18px] font-IRANYekanExtra">کاربران ستادی</p>)}
                {isActive("/admin/provinceUsers") && (<p className="text-[18px] font-IRANYekanExtra">کاربران استانی</p>)}
                {isActive("/admin/users") && (<p className="text-[18px] font-IRANYekanExtra">متقاضیان</p>)}
                {/* {isActive("/admin/usersList") && (<p className="text-[18px] font-IRANYekanExtra">کاربران سامانه</p>)} */}
                {/* {isActive("/admin/report") && (<p className="text-[18px] font-IRANYekanExtra">گزارشات و استعلام</p>)} */}
                {isActive("/admin/staticalReport") && (<p className="text-[18px] font-IRANYekanExtra">گزارشات آماری استانی</p>)}
                {isActive("/admin/detailReport") && (<p className="text-[18px] font-IRANYekanExtra">گزارشات جزئیات پرونده‌ها</p>)}
                {isActive("/admin/report") && (<p className="text-[18px] font-IRANYekanExtra">استعلام</p>)}
                {isActive("/admin/changePassword") && (<p className="text-[18px] font-IRANYekanExtra">تغییر رمزعبور</p>)}
                {isActive("/admin/support") && (<p className="text-[18px] font-IRANYekanExtra">تیکت ها</p>)}
                {/* {isActive("/admin/increaseTime") && (<p className="text-[18px] font-IRANYekanExtra">افزایش مهلت بررسی تقاضاها</p>)} */}
                {isActive("/admin/usersList/add") && (<p className="text-[18px] font-IRANYekanExtra">مدیریت کاربران</p>)}
                {isActive("/admin/internal/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>)}
                {isActive("/admin/external/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی خارجی</p>)}
            </div>


            <div className="flex items-center">
                <div className="ml-3 max-w-[220px]">
                    <p className="text-[15px] font-IRANYekanBold text-[#444] truncate">
                        کاربر{" "}
                        <span className="font-IRANYekanExtra text-mainBlue">
                            ادمین کل
                        </span>
                        ، خوش آمدید!
                    </p>
                </div>
                <div className="h-[48px] bg-lightLightBlue rounded-[50px] flex items-center px-[15px]">
                    <p className="text-[17px] font-IRANYekanExtra text-mainBlue">{currentTime}</p>
                    <p className="text-[18px] mx-1 font-IRANYekanExtra text-mainBlue">-</p>
                    <p className="text-[17px] font-IRANYekanExtra text-mainBlue">{currentDate}</p>
                </div>
                <div className="relative h-[48px] w-[48px] bg-lightRed flex justify-center items-center rounded-full mr-2 ">
                    <Bell color={"#C00000"} />
                    <div className="absolute right-0 top-1 w-[11px] h-[11px] bg-darkRed rounded-full flex  justify-center items-center ">
                        <p className="text-[10px] font-IRANYekanExtra text-white">0</p>
                    </div>
                </div>
                {/* <div className="h-[48px] w-[48px] bg-mainYellow flex justify-center items-center rounded-full mr-2">
                    <Person />
                </div> */}
                {/* <div className="mr-[6px]">
                    <Down />
                </div> */}
            </div>


        </div>
    )
}

export default AdminTopBar;