import MainPic from "../../assets/icons/Login/LoginNavbarPic";
import '../../index.css';
import { Link, useNavigate } from 'react-router-dom';

const LoginNavbar = () => {
    return (
        <div className="w-[100%] h-[66px] flex justify-center items-start ">
            <div className="mt-[-6px] b1115:hidden">
            <MainPic/>
            
            </div>
            <div className="h-[46px] mt-[-2px] w-full bg-navBlue shadow-navShadow b1115:flex hidden">
            </div>
            <div className="flex justify-center items-center absolute mt-2">
                <Link className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow">صفحه اصلی</Link>
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link to={'/karyabiList'} className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow">لیست کاریابی‌ها</Link>
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow">راهنما</Link>
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link to={'/faq'} className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow">سوالات متداول</Link>
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link to={'/contact-us'} className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow">تماس با ما</Link>
                
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow " to={'/expertMainLogin'}>ورود کارشناس</Link>
                <p className="font-IRANYekanBold text-[16px] text-white mx-[35px] z940:mx-[25px] z940:sm:mx-3">.</p>
                <Link className="font-IRANYekanMedium text-[14px] text-white hover:text-mainYellow" to={'/karyabiLogin'}>ورود متقاضی</Link>
            </div>

        </div>
    );
  };
  
  export default LoginNavbar;