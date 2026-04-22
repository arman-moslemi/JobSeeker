import { useLocation, Link } from "react-router-dom";
import pic from "../../../assets/img/userImg/UserSideBarLogo.png";
import DashboardIcon from "../../../assets/icons/UserIcon/Home";
import ExitIcon from "../../../assets/icons/UserIcon/Exit";
import LicensesIcon from "../../../assets/icons/UserIcon/Sheet";
import Lock from "../../../assets/icons/UserIcon/Lock";
import UsersIcon from "../../../assets/icons/UserIcon/Users";
import File2 from "../../../assets/icons/UserIcon/File2";
const AdminSideBar = () => {

    const location = useLocation(); 
    const isActive = (path) => location.pathname === path; 




    return (
        <div className="w-[390px] min-w-[300px] min-h-screen h-full top-0 sticky bg-darkBlue">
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
             
      
             
                <li className="w-full h-[56px] mb-2">
                    {isActive("/admin/usersList") ?
                        <Link to="/admin/usersList" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <UsersIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">کاربران سامانه</p>
                        </Link>
                        :
                        <Link to="/admin/usersList" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <UsersIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">کاربران سامانه</p>
                        </Link>
                    }
                </li>
                <li className="w-full h-[56px] mb-2">
                    {isActive("/central/submittedAppeals") ?
                        <Link to="/central/submittedAppeals" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <LicensesIcon color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">گزارشات و استعلام</p>
                        </Link>
                        :
                        <Link to="/central/submittedAppeals" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <LicensesIcon />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">گزارشات و استعلام</p>
                        </Link>
                    }
                </li>
                <li className="w-full h-[56px] mb-2">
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
                </li>
                <li className="w-full h-[56px] mb-2">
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
                </li>
                <li className="w-full h-[56px] mb-2">
                    {isActive("/setad/changePassword") ?
                        <Link to="/setad/changePassword" className="w-full h-full flex justify-start items-center px-3 bg-lightBlue rounded-[15px]">
                            <Lock color={"#33658A"} />
                            <p className="mr-[15px] text-[16px] text-mainBlue font-IRANYekanExtra hover:text-lightBlue">تغییر رمزعبور</p>
                        </Link>
                        :
                        <Link to="/setad/changePassword" className="w-full h-full flex justify-start items-center px-3 bg-none rounded-[15px]">
                            <Lock color="#86BBD8" />
                            <p className="mr-[15px] text-[16px] text-white font-IRANYekanMedium hover:text-lightBlue">تغییر رمزعبور</p>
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

export default AdminSideBar;