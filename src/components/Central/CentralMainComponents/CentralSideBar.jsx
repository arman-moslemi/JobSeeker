import { useLocation, Link } from "react-router-dom";
import pic from "../../../assets/img/userImg/UserSideBarLogo.png";
import DashboardIcon from "../../../assets/icons/UserIcon/Home";
import ExitIcon from "../../../assets/icons/UserIcon/Exit";
import LicensesIcon from "../../../assets/icons/UserIcon/Sheet";
import DocumentationIcon from "../../../assets/icons/UserIcon/Book";
import X from "../../../assets/icons/UserIcon/X";

const CentralSideBar = ({ setIsOpen, isOpen }) => {

    const location = useLocation();
    const isActive = (path) => location.pathname === path;




    return (
        <div className={` ${isOpen ? "b1115:absolute b1115:z-10 w-[310px] min-h-screen" : "b1115:hidden w-[320px] min-h-screen"} top-0 sticky bg-darkBlue`}>
            <div onClick={() => setIsOpen(false)} className="hidden b1115:flex justify-end pt-2 pl-2 cursor-pointer "><X color={'#86BBD8'} /></div>
            <div className="w-full flex justify-center">
                <img src={pic} alt="img" className="w-[170px] mt-[42px] mb-[36px]" />
            </div>
            <ul className="px-[20px]">
                {/* <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/central/dashboard") ?
                        <Link to="/central/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DashboardIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">داشبورد</p>
                        </Link>
                        :
                        <Link to="/central/dashboard" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <DashboardIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">داشبورد</p>
                        </Link>
                    }
                </li> */}



                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/central/submittedAppeals") ?
                        <Link to="/central/submittedAppeals" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <LicensesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">اعتراضات ثبت شده</p>
                        </Link>
                        :
                        <Link to="/central/submittedAppeals" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <LicensesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">اعتراضات ثبت شده</p>
                        </Link>
                    }
                </li>

                <li onClick={() => setIsOpen(false)} className="w-full h-[56px] mb-2">
                    {isActive("/user/documentation") ?
                        <Link to="/user/documentation" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <DocumentationIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-darkBlue">مستندات آموزشی</p>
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

export default CentralSideBar;