import { useLocation, Link } from "react-router-dom";
import pic from "../../../assets/img/userImg/UserSideBarLogo.png";
import DashboardIcon from "../../../assets/icons/UserIcon/Home";
import RequestsHistoryIcon from "../../../assets/icons/UserIcon/File";
import ExitIcon from "../../../assets/icons/UserIcon/Exit";
import LicensesIcon from "../../../assets/icons/UserIcon/Sheet";
import NoticesIcon from "../../../assets/icons/UserIcon/Bell";
import ProtestsIcon from "../../../assets/icons/UserIcon/File2";
import DocumentationIcon from "../../../assets/icons/UserIcon/Book";
import SupportIcon from "../../../assets/icons/UserIcon/Message";
import X from "../../../assets/icons/UserIcon/X";

const UserSideBar = ({ setIsOpen, isOpen }) => {

    const location = useLocation(); // دریافت مسیر فعلی
    const isActive = (path) => location.pathname === path; // بررسی لینک فعال


    return (
        <div className={` ${isOpen ? "b1115:absolute b1115:z-10 w-[310px] h-[850px]" : "b1115:hidden w-[390px] h-screen"} sticky  top-0  bg-darkBlue`}>
            <div onClick={() => setIsOpen(false)} className="hidden b1115:flex justify-end pt-2 pl-2 cursor-pointer "><X color={'#86BBD8'} /></div>
            <div className="w-full flex justify-center">
                <img src={pic} alt="img" className="w-[170px] mt-[42px] mb-[10px]" />
            </div>
            <ul className="px-[20px]">
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/dashboard") ?
                        <Link to="/user/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DashboardIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">داشبورد</p>
                        </Link>
                        :
                        <Link to="/user/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DashboardIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">داشبورد</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/requestsHistory") ?
                        <Link to="/user/requestsHistory" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <RequestsHistoryIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">تاریخچه درخواست‌های من</p>
                        </Link>
                        :
                        <Link to="/user/requestsHistory" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <RequestsHistoryIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">تاریخچه درخواست‌های من</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/licenses") ?
                        <Link to="/user/licenses" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <LicensesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">مجوزهای من</p>
                        </Link>
                        :
                        <Link to="/user/licenses" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <LicensesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">مجوزهای من</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/notices") ?
                        <Link to="/user/notices" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <NoticesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">پیام‌ها و اعلان‌ها</p>
                        </Link>
                        :
                        <Link to="/user/notices" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <NoticesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">پیام‌ها و اعلان‌ها</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/protests") ?
                        <Link to="/user/protests" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <ProtestsIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">اعتراضات ثبت شده</p>
                        </Link>
                        :
                        <Link to="/user/protests" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <ProtestsIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">اعتراضات ثبت شده</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/documentation") ?
                        <Link to="/user/documentation" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DocumentationIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">مستندات آموزشی</p>
                        </Link>
                        :
                        <Link to="/user/documentation" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DocumentationIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">مستندات آموزشی</p>
                        </Link>
                    }
                </li>
                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/support") ?
                        <Link to="/user/support" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <SupportIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra">تیکت و پشتیبانی</p>
                        </Link>
                        :
                        <Link to="/user/support" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <SupportIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium">تیکت و پشتیبانی</p>
                        </Link>
                    }
                </li>
                <li className="w-full h-[56px] rounded-[15px] mb-2 flex justify-start items-center px-3 bg-none">
                    <ExitIcon />
                    <Link to={'/karyabiLogin'} className="mr-[15px] text-[16px] text-mainOrange font-IRANYekanMedium">خروج</Link>
                </li>

            </ul>
        </div>
    )
}

export default UserSideBar;