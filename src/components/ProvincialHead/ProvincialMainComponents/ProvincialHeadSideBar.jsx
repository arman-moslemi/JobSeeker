import { useLocation, Link } from "react-router-dom";
import pic from "../../../assets/img/userImg/UserSideBarLogo.png";
import DashboardIcon from "../../../assets/icons/UserIcon/Home";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import ExitIcon from "../../../assets/icons/UserIcon/Exit";
import LicensesIcon from "../../../assets/icons/UserIcon/Sheet";
import UsersIcon from "../../../assets/icons/UserIcon/Users";
import ProtestsIcon from "../../../assets/icons/UserIcon/File2";
import DocumentationIcon from "../../../assets/icons/UserIcon/Book";
import SupportIcon from "../../../assets/icons/UserIcon/Message";
import X from "../../../assets/icons/UserIcon/X";
import Cookies from "universal-cookie";

import BlueDown from "../../../assets/icons/UserIcon/BlueDown";
import { useState } from "react";
const ProvincialHeadSideBar = ({ setIsOpen, isOpen }) => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path;
    const cookies = new Cookies();
    const role2 = cookies.get("Role");
    const alertNewDakheli = cookies.get("alertNewDakheli");
    const alertNewKhareji = cookies.get("alertNewKhareji");



    const requestsPaths = [
        "/provincial/internalDashboard",
    ]
    const [openRequests, setOpenRequests] = useState(false);
    const [openOldRequests, setOpenOldRequests] = useState(false);
    const isRequestsActive = requestsPaths.includes(location.pathname);
    return (
        <div className={`${isOpen ? "b1115:absolute b1115:z-10 w-[310px] h-screen min-h-screen" : "b1115:hidden w-[360px] h-screen min-h-screen"} top-0 sticky bg-darkBlue`}>
            <div onClick={() => setIsOpen(false)} className="hidden b1115:flex justify-end pt-2 pl-2 cursor-pointer "><X color={'#86BBD8'} /></div>
            <div className="w-full flex justify-center">
                <img src={pic} alt="img" className="w-[120px] mt-[20px] mb-[10px]" />
            </div>
            <ul className="px-[20px]">
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/provincial/dashboard") ?
                        <Link to="/provincial/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DashboardIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">داشبورد</p>
                        </Link>
                        :
                        <Link to="/provincial/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DashboardIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">داشبورد</p>
                        </Link>
                    }
                </li>
                {role2 === "ExpertOstan" ? null :
                    <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                        {isActive("/provincial/usersList") ?
                            <Link to="/provincial/usersList" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                                <UsersIcon color={"#33658A"} />
                                <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">کاربران استانی</p>
                            </Link>
                            :
                            <Link to="/provincial/usersList" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                                <UsersIcon />
                                <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue" >کاربران استانی</p>
                            </Link>
                        }
                    </li>
                }
                <li className="w-full mb-2">
                    <button
                        onClick={() => setOpenRequests(!openRequests)}
                        className={`w-full h-[56px] flex items-center justify-between px-3 rounded-[15px] 
                        ${(openRequests || isRequestsActive) ? "bg-lightBlue" : ""}`}
                    >
                        <div className="flex items-center">
                            <LicensesIcon color={(openRequests || isRequestsActive) ? "#33658A" : "#86BBD8"} />
                            <p
                                className={`mr-[15px] text-[16px] hover:text-white 
                                ${(openRequests || isRequestsActive)
                                        ? "text-mainBlue font-IRANYekanExtra"
                                        : "text-white font-IRANYekanMedium"
                                    }`}
                            >
                                درخواست‌های واصله
                            </p>
                        </div>

                        <BlueDown
                            className={`w-4 h-4 duration-300 ${(openRequests || isRequestsActive) ? "rotate-180" : ""}`}
                            color={`${(openRequests || isRequestsActive) ? "#2F4858 " : "#86BBD8"}`}
                        />
                    </button>

                    {(openRequests || isRequestsActive) && (
                        <ul className="mt-2 mr-10 flex flex-col pr-[30px] gap-1 transition-all">
                            <li onClick={() => setIsOpen(false)}>
                                <div className="flex items-center">
                                    <Link
                                        to="/provincial/internal/dashboard"
                                        className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincial/internal/dashboard")
                                                ? "text-lightBlue"
                                                : "text-white hover:text-lightBlue"
                                            }`}
                                    >
                                        کاریابی داخلی
                                    </Link>
                                    <div className="w-[18px] h-[18px] flex justify-center items-center rounded-full bg-darkRed mr-[6px] mt-1">
                                        <p className="text-white font-IRANYekanBold text-[13px]">{alertNewDakheli}</p>
                                    </div>
                                </div>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <div className="flex items-center">
                                    <Link
                                        to="/provincial/external/dashboard"
                                        className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincial/external/dashboard")
                                                ? "text-lightBlue"
                                                : "text-white hover:text-lightBlue"
                                            }`}
                                    >
                                        کاریابی خارجی
                                    </Link>
                                    <div className="w-[18px] h-[18px] flex justify-center items-center rounded-full bg-darkRed mr-[6px] mt-1">
                                        <p className="text-white font-IRANYekanBold text-[13px]">{alertNewKhareji}</p>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    )}
                </li>
                {role2 === "ExpertOstan" ? null :
                    <li className="w-full mb-2">
                        <button
                            onClick={() => setOpenOldRequests(!openOldRequests)}
                            className={`w-full h-[56px] flex items-center justify-between px-3 rounded-[15px] 
                        ${openOldRequests ? "bg-lightBlue" : ""}`}
                        >
                            <div className="flex items-center">
                                <LicensesIcon color={openOldRequests ? "#33658A" : "#86BBD8"} />
                                <p className={`mr-[15px] text-[16px] hover:text-darkBlueBlue ${openOldRequests ? "text-mainBlue font-IRANYekanExtra" : "text-white font-IRANYekanMedium"}`}>
                                    کاریابی‌های قدیمی
                                </p>
                            </div>


                            <BlueDown
                                className={`w-4 h-4  duration-300 ${openOldRequests ? "rotate-180" : ""}`}
                                color={`${openOldRequests ? "#2F4858 " : "#86BBD8"}`}
                            />
                        </button>


                        {openOldRequests && (
                            <ul className="mt-2 mr-10 flex flex-col pr-[30px] gap-1 transition-all">
                                <li onClick={() => setIsOpen(false)}>
                                    <Link
                                        to="/provincial/addOldAgency"
                                        className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincial/addOldAgency")
                                                ? "text-lightBlue"
                                                : "text-white hover:text-lightBlue"
                                            }`}
                                    >
                                        ثبت کاریابی قدیمی
                                    </Link>
                                </li>
                                <li onClick={() => setIsOpen(false)}>
                                    <Link
                                        to="/provincial/oldAgenciesList"
                                        className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincial/oldAgenciesList")
                                                ? "text-lightBlue"
                                                : "text-white hover:text-lightBlue"
                                            }`}
                                    >
                                        لیست کاریابی‌های قدیمی
                                    </Link>
                                </li>

                            </ul>
                        )}
                    </li>}
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/provincial/report") ?
                        <Link to="/provincial/report" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <Analysis color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">استعلام و گزارش‌گیری</p>
                        </Link>
                        :
                        <Link to="/provincial/report" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <Analysis />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">استعلام و گزارش‌گیری</p>
                        </Link>
                    }
                </li>
                {/* <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/support") ?
                        <Link to="/user/support" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <SupportIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">تیکت و پشتیبانی</p>
                        </Link>
                        :
                        <Link to="/user/support" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <SupportIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تیکت و پشتیبانی</p>
                        </Link>
                    }
                </li> */}

                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/provincial/karyabiList") ?
                        <Link to="/provincial/karyabiList" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <ProtestsIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">لیست کاریابی‌ها</p>
                        </Link>
                        :
                        <Link to="/provincial/karyabiList" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <ProtestsIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">لیست کاریابی‌ها</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/documentation") ?
                        <Link to="/user/documentation" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DocumentationIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">مستندات آموزشی</p>
                        </Link>
                        :
                        <Link to="/user/documentation" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DocumentationIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">مستندات آموزشی</p>
                        </Link>
                    }
                </li>

                <li className="w-full h-[56px] rounded-[15px] mb-2 flex justify-start items-center px-3 bg-none">
                    <ExitIcon />
                    <Link to={'/'} className="mr-[15px] text-[16px] text-mainOrange font-IRANYekanMedium">خروج</Link>
                </li>

            </ul>
        </div>
    )
}

export default ProvincialHeadSideBar;