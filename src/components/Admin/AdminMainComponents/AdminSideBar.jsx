import { useLocation, Link } from "react-router-dom";
import pic from "../../../assets/img/userImg/UserSideBarLogo.png";
import DashboardIcon from "../../../assets/icons/UserIcon/Home";
import ExitIcon from "../../../assets/icons/UserIcon/Exit";
import LicensesIcon from "../../../assets/icons/UserIcon/Sheet";
import Lock from "../../../assets/icons/UserIcon/Lock";
import UsersIcon from "../../../assets/icons/UserIcon/Users";
import File2 from "../../../assets/icons/UserIcon/File2";
import BlueDown from "../../../assets/icons/UserIcon/BlueDown";
import Analysis from "../../../assets/icons/UserIcon/Analysis";
import { useState } from "react";
const AdminSideBar = ({ setIsOpen, isOpen }) => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path;




    const requestsPaths = [
        "/provincial/internalDashboard",
    ]
    const [openRequests, setOpenRequests] = useState(false);
    const [openRequests2, setOpenRequests2] = useState(false);
    const [openRequests3, setOpenRequests3] = useState(false);
    const [openOldRequests, setOpenOldRequests] = useState(false);
    const isRequestsActive = requestsPaths.includes(location.pathname);




    return (
        <div className="w-[330px] min-w-[300px] min-h-screen h-full top-0 sticky bg-darkBlue">
            <div className="w-full flex justify-center">
                <img src={pic} alt="img" className="w-[170px] mt-[42px] mb-[36px]" />
            </div>
            <ul className="px-[20px]">
                <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/dashboard") ?
                        <Link to="/admin/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DashboardIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">داشبورد</p>
                        </Link>
                        :
                        <Link to="/admin/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DashboardIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">داشبورد</p>
                        </Link>
                    }
                </li>

                <li className="w-full mb-2">
                    <button
                        onClick={() => setOpenRequests(!openRequests)}
                        className={`w-full h-[56px] flex items-center justify-between px-3 rounded-[15px] 
                        ${(openRequests || isRequestsActive) ? "bg-lightBlue" : ""}`}
                    >
                        <div className="flex items-center">
                            <UsersIcon color={(openRequests || isRequestsActive) ? "#33658A" : "#86BBD8"} />
                            <p
                                className={`mr-[15px] text-[16px]  
                                ${(openRequests || isRequestsActive)
                                        ? "text-mainBlue font-IRANYekanExtra"
                                        : "text-white font-IRANYekanMedium"
                                    }`}
                            >کاربران سامانه</p>
                        </div>

                        <BlueDown
                            className={`w-4 h-4 duration-300 ${(openRequests || isRequestsActive) ? "rotate-180" : ""}`}
                            color={`${(openRequests || isRequestsActive) ? "#2F4858 " : "#86BBD8"}`}
                        />
                    </button>

                    {(openRequests || isRequestsActive) && (
                        <ul className="mt-2 mr-10 flex flex-col pr-[30px] gap-1 transition-all">
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/setadUsers"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/setadUsers")
                                            ? "text-lightBlue"
                                            : "text-white "
                                        }`}
                                >
                                    کاربران ستادی
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/provinceUsers"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/provinceUsers")
                                            ? "text-lightBlue"
                                            : "text-white "
                                        }`}
                                >
                                    کاربران استانی
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/users"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/users")
                                            ? "text-lightBlue"
                                            : "text-white"
                                        }`}
                                >
                                    متقاضیان
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>

                <li className="w-full mb-2">
                    <button
                        onClick={() => setOpenRequests2(!openRequests2)}
                        className={`w-full h-[56px] flex items-center justify-between px-3 rounded-[15px] 
                        ${(openRequests2 || isRequestsActive) ? "bg-lightBlue" : ""}`}
                    >
                        <div className="flex items-center">
                            <LicensesIcon color={(openRequests2 || isRequestsActive) ? "#33658A" : "#86BBD8"} />
                            <p
                                className={`mr-[15px] text-[16px] hover:text-white 
                                ${(openRequests2 || isRequestsActive)
                                        ? "text-mainBlue font-IRANYekanExtra"
                                        : "text-white font-IRANYekanMedium"
                                    }`}
                            >
                                درخواست‌های واصله
                            </p>
                        </div>

                        <BlueDown
                            className={`w-4 h-4 duration-300 ${(openRequests2 || isRequestsActive) ? "rotate-180" : ""}`}
                            color={`${(openRequests2 || isRequestsActive) ? "#2F4858 " : "#86BBD8"}`}
                        />
                    </button>

                    {(openRequests2 || isRequestsActive) && (
                        <ul className="mt-2 mr-10 flex flex-col pr-[30px] gap-1 transition-all">
                            <li onClick={() => setIsOpen(false)} className="">
                                <Link
                                    to="/admin/internal/dashboard"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/internal/dashboard")
                                            ? "text-lightBlue"
                                            : "text-white hover:text-lightBlue"
                                        }`}
                                >
                                    کاریابی داخلی
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/external/dashboard"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/external/dashboard")
                                            ? "text-lightBlue"
                                            : "text-white hover:text-lightBlue"
                                        }`}
                                >
                                    کاریابی خارجی
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>



                {/* <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/usersList") ?
                        <Link to="/admin/usersList" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <UsersIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">کاربران سامانه</p>
                        </Link>
                        :
                        <Link to="/admin/usersList" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <UsersIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">کاربران سامانه</p>
                        </Link>
                    }
                </li> */}
                <li className="w-full mb-2">
                    <button
                        onClick={() => setOpenRequests3(!openRequests3)}
                        className={`w-full h-[56px] flex items-center justify-between px-3 rounded-[15px] 
                        ${(openRequests3 || isRequestsActive) ? "bg-lightBlue" : ""}`}
                    >
                        <div className="flex items-center">
                            <Analysis color={(openRequests3 || isRequestsActive) ? "#33658A" : "#86BBD8"} />
                            <p
                                className={`mr-[15px] text-[16px]  
                                ${(openRequests3 || isRequestsActive)
                                        ? "text-mainBlue font-IRANYekanExtra"
                                        : "text-white font-IRANYekanMedium"
                                    }`}
                            >
                                گزارشات و استعلام
                            </p>
                        </div>

                        <BlueDown
                            className={`w-4 h-4 duration-300 ${(openRequests3 || isRequestsActive) ? "rotate-180" : ""}`}
                            color={`${(openRequests3 || isRequestsActive) ? "#2F4858 " : "#86BBD8"}`}
                        />
                    </button>

                    {(openRequests3 || isRequestsActive) && (
                        <ul className="mt-2 mr-10 flex flex-col pr-[30px] gap-1 transition-all">
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/staticalReport"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/staticalReport")
                                            ? "text-lightBlue"
                                            : "text-white "
                                        }`}
                                >
                                    گزارشات آماری استانی
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/detailReport"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/detailReport")
                                            ? "text-lightBlue"
                                            : "text-white "
                                        }`}
                                >
                                    گزارشات جزئیات پرونده‌ها
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/admin/report"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/admin/report")
                                            ? "text-lightBlue"
                                            : "text-white"
                                        }`}
                                >
                                    استعلام
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>
                {/* <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/increaseTime") ?
                        <Link to="/admin/increaseTime" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <LicensesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">افزایش مهلت بررسی تقاضا</p>
                        </Link>
                        :
                        <Link to="/admin/increaseTime" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <LicensesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">افزایش مهلت بررسی تقاضا</p>
                        </Link>
                    }
                </li> */}
                {/* <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/increaseTime") ?
                        <Link to="/admin/increaseTime" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <File2 color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">تغییر تاریخچه تقاضاها</p>
                        </Link>
                        :
                        <Link to="/admin/increaseTime" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <File2 />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تغییر تاریخچه تقاضاها</p>
                        </Link>
                    }
                </li> */}
                <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/support") ?
                        <Link to="/admin/report" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <LicensesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px]  text-mainBlue font-IRANYekanExtra hover:text-darkBlue">تیکت ها</p>
                        </Link>
                        :
                        <Link to="/admin/support" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <LicensesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تیکت ها</p>
                        </Link>
                    }
                </li>
                <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/changePassword") ?
                        <Link to="/admin/changePassword" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <Lock color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">تغییر رمزعبور</p>
                        </Link>
                        :
                        <Link to="/admin/changePassword" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <Lock color="#86BBD8" />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تغییر رمزعبور</p>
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

export default AdminSideBar;