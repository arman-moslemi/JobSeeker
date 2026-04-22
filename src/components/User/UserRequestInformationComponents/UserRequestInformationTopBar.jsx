import { useLocation, Link } from "react-router-dom";


const UserRequestInformationTopBar = () => {

    const location = useLocation(); // دریافت مسیر فعلی
    const isActive = (path) => location.pathname === path; // بررسی لینک فعال
    const foreignReq = true;
    return (
        <div className="pt-[14px]">
            <p className="text-[18px] font-IRANYekanExtra pr-5 mb-[60px]">اطلاعات خواسته شده را به ترتیب مراحل تکمیل کنید تا درخواست شما ثبت شود.</p>
            <ul className={`w-full border-b-[2px] border-mainBlue px-[25px] grid ${foreignReq ? "grid-cols-6" : "grid-cols-5"}  gap-3`}>
                <li className={`col-span-1 hidden xl:flex rounded-t-[10px] bg-lightLightBlue py-1 border-b-[2px] border-mainBlue`}>
                    <div to="/user/requestInformation/personal" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] text-mainBlue font-IRANYekanExtra`}>گام قبل</p>
                    </div>
                </li>
                <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/personal") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/personal" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/personal") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>اطلاعات هویتی</p>
                    </Link>
                </li>
                <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/additional") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/additional" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/additional") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>اطلاعات تکمیلی</p>
                    </Link>
                </li>
                <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/job") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/job" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/job") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>اطلاعات شغلی</p>
                    </Link>
                </li>
                <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/employment") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/employment" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/employment") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>اطلاعات کاریابی</p>
                    </Link>
                </li>

                {
                    foreignReq ?
                        <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/form") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                            <Link to="/user/requestInformation/form" className="w-full h-full cursor-pointer flex justify-center items-center">
                                <p className={`text-[18px] ${isActive("/user/requestInformation/form") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>فرم تکمیلی</p>
                            </Link>
                        </li>
                        :
                        null
                }
                <li className={`col-span-1 rounded-t-[10px] ${isActive("/user/requestInformation/uploadDocuments") ? "bg-mainBlue" : "bg-lightLightBlue"}  py-1 border-b-[2px] border-mainBlue`}>
                    <Link to="/user/requestInformation/uploadDocuments" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] ${isActive("/user/requestInformation/uploadDocuments") ? "text-white" : "text-mainBlue"}  font-IRANYekanExtra`}>بارگزاری مدارک</p>
                    </Link>
                </li>
                <li className={`col-span-1 xl:flex hidden rounded-t-[10px] bg-lightLightBlue py-1 border-b-[2px] border-mainBlue`}>
                    <div to="/user/requestInformation/personal" className="w-full h-full cursor-pointer flex justify-center items-center">
                        <p className={`text-[18px] text-mainBlue font-IRANYekanExtra`}>گام بعد</p>
                    </div>
                </li>
            </ul>
        </div>
    )
}

export default UserRequestInformationTopBar;