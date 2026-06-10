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
import BlueDown from "../../../assets/icons/UserIcon/BlueDown";
import { useState } from "react";

const ProvincialMemberSideBar = ({ setIsOpen, isOpen }) => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path;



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
                <img src={pic} alt="img" className="w-[170px] mt-[42px] mb-[36px]" />
            </div>
            <ul className="px-[20px]">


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
                                <Link
                                    to="/provincialMember/newRequest"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincialMember/newRequest")
                                            ? "text-lightBlue"
                                            : "text-white hover:text-lightBlue"
                                        }`}
                                >
                                    کاریابی داخلی
                                </Link>
                            </li>
                            <li onClick={() => setIsOpen(false)}>
                                <Link
                                    to="/provincialMember/newRequest"
                                    className={`text-[14px] font-IRANYekanMedium flex py-1 
                                        ${isActive("/provincialMember/newRequest")
                                            ? "text-mainBlue"
                                            : "text-white hover:text-lightBlue"
                                        }`}
                                >
                                    کاریابی خارجی
                                </Link>
                            </li>
                        </ul>
                    )}
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/provincialMember/requestHistory") ?
                        <Link to="/provincialMember/requestHistory" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <ProtestsIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">تاریخچه درخواست ها</p>
                        </Link>
                        :
                        <Link to="/provincialMember/requestHistory" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <ProtestsIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تاریخچه درخواست ها</p>
                        </Link>
                    }
                </li>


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

export default ProvincialMemberSideBar;