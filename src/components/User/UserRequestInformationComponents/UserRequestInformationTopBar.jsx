import { useLocation, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Cookies from "universal-cookie";


const UserRequestInformationTopBar = () => {

    const location = useLocation(); // دریافت مسیر فعلی
    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const foreignReq = true;
    const navigate = useNavigate();
    const [userKaryabiType, setUserKaryabiType] = useState("");

    const getCookie = (name) => {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return parts.pop().split(';').shift();
    };
    const savedView = getCookie("requestView");

    useEffect(() => {
        const cookies = new Cookies();
        setUserKaryabiType(cookies.get("userKaryabiType"));
    }, []);

    return (
        <div className="pt-[14px]">
            <p className="text-[18px] font-IRANYekanExtra pr-5 mb-[60px]">اطلاعات خواسته شده را به ترتیب مراحل تکمیل کنید تا درخواست شما ثبت شود.</p>
            <ul className={`w-full border-b-[2px] border-mainBlue px-[25px] grid ${userKaryabiType === 2 ? "grid-cols-6" : "grid-cols-5"}  gap-3`}>
                {/* <li className={`col-span-1 hidden xl:flex rounded-t-[10px] bg-lightLightBlue py-1 border-b-[2px] border-mainBlue`}>
                    <div to="/user/requestInformation/personal" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] text-mainBlue font-IRANYekanExtra`}>گام قبل</p>
                    </div>
                </li> */}
                <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/personal") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <div onClick={() => navigate(`/user/requestInformation/personal?edit=${savedView}`)} className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/personal") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>اطلاعات هویتی</p>
                    </div>
                </li>
                <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/additional") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/additional" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/additional") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>اطلاعات تکمیلی</p>
                    </Link>
                </li>
                <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/job") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/job" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/job") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>اطلاعات شغلی</p>
                    </Link>
                </li>
                <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/employment") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/employment" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/employment") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>اطلاعات کاریابی</p>
                    </Link>
                </li>

                {
                    userKaryabiType === 2 ?
                        <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/form") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                            <Link to="/user/requestInformation/form" className="w-full h-full cursor-pointer flex justify-center items-center">
                                <p className={`text-[18px] ${isActive("/user/requestInformation/form") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>فرم تکمیلی</p>
                            </Link>
                        </li>
                        :
                        null
                }
                {/* {
                    userKaryabiType === 2 ?
                        <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/foreign") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                            <Link to="/user/requestInformation/foreign" className="w-full h-full cursor-pointer flex justify-center items-center">
                                <p className={`text-[18px] ${isActive("/user/requestInformation/foreign") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>فرم خارجی</p>
                            </Link>
                        </li>
                        :
                        null
                } */}
                <li className={`col-span-1 sm:col-span-2 sm:p365:col-span-3 rounded-t-[10px] ${isActive("/user/requestInformation/uploadDocuments") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/uploadDocuments" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/uploadDocuments") ? "text-white" : "text-mainBlue"} text-center mx-2  font-IRANYekanExtra`}>بارگذاری مدارک</p>
                    </Link>
                </li>
                {/* <li className={`col-span-1 xl:flex hidden rounded-t-[10px] bg-lightLightBlue py-1 border-b-[2px] border-mainBlue`}>
                    <div to="/user/requestInformation/personal" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] text-mainBlue font-IRANYekanExtra`}>گام بعد</p>
                    </div>
                </li> */}
            </ul>
        </div>
    )
}

export default UserRequestInformationTopBar;