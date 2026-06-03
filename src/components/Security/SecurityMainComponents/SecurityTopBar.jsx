
import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Bell from "../../../assets/icons/UserIcon/Bell";
import Person from "../../../assets/icons/UserIcon/Person";
import Down from "../../../assets/icons/UserIcon/Down";
import More from "../../../assets/icons/UserIcon/More";

const SecurityTopBar = ({ setIsOpen, mainRole }) => {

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
        <div className="w-full h-[80px] z940:h-[96px] sm:h-[145px] sm:p-3 sm:flex-col-reverse px-6 flex justify-between items-center bg-white">
            <div className="flex w-full justify-start items-center sm:mt-3">
                <div onClick={() => setIsOpen(true)} className="hidden cursor-pointer b1115:flex pl-3"><More /></div>
                {isActive("/security/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">داشبورد</p>)}
                {isActive("/security/internalRequest") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>)}
                {isActive("/security/internalRequest/detail") && (<p className="text-[18px] font-IRANYekanExtra">مشاهده درخواست</p>)}
                {isActive("/security/requestsHistory") && (<p className="text-[18px] font-IRANYekanExtra">تاریخچه درخواست‌ها</p>)}
                {isActive("/security/internal/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>)}
                {isActive("/security/external/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی خارجی</p>)}

                {isActive("/daryayi/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">داشبورد</p>)}
                {isActive("/daryayi/internalRequest") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>)}
                {isActive("/daryayi/internalRequest/detail") && (<p className="text-[18px] font-IRANYekanExtra">مشاهده درخواست</p>)}
                {isActive("/daryayi/requestsHistory") && (<p className="text-[18px] font-IRANYekanExtra">تاریخچه درخواست‌ها</p>)}
                {isActive("/daryayi/internal/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>)}
                {isActive("/daryayi/external/dashboard") && (<p className="text-[18px] font-IRANYekanExtra">کاریابی خارجی</p>)}
            </div>



            <div className="flex z940:flex-col-reverse z940:items-end w-full justify-end  items-center">
                <div className="ml-3 z940:ml-0 z940:mt-2 max-w-[220px]">
                    <p className="text-[15px] font-IRANYekanBold text-[#444] truncate">
                        کاربر{" "}
                        {mainRole === "daryayi" ?
                            <span className="font-IRANYekanExtra text-mainBlue">
                                کاریابی دریایی
                            </span>
                            :
                            <span className="font-IRANYekanExtra text-mainBlue">
                                حراست
                            </span>
                        }
                        ، خوش آمدید!
                    </p>
                </div>
                <div className="flex justify-center items-center">
                    <div className="h-[48px] bg-lightLightBlue rounded-[50px] flex items-center px-[15px]">
                        <p className="text-[17px] font-IRANYekanExtra text-mainBlue">{currentTime}</p>
                        <p className="text-[18px] mx-1 font-IRANYekanExtra text-mainBlue">-</p>
                        <p className="text-[17px] font-IRANYekanExtra text-mainBlue">{currentDate}</p>
                    </div>
                    <div className="relative h-[48px] w-[48px] bg-lightRed flex justify-center items-center rounded-full mr-2 ">
                        <Bell color={"#C00000"} />
                        <div className="absolute right-0 top-1 w-[11px] h-[11px] bg-darkRed rounded-full flex  justify-center items-center ">
                            <p className="text-[10px] font-IRANYekanExtra text-white">1</p>
                        </div>
                    </div>
                    {/* <div className="h-[48px] w-[48px] bg-mainYellow flex justify-center items-center rounded-full mr-2">
                        <Person />
                    </div>
                    <div className="mr-[6px]">
                        <Down />
                    </div> */}
                </div>
            </div>


        </div>
    )
}

export default SecurityTopBar;