import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import Bell from "../../../assets/icons/UserIcon/Bell";
import Person from "../../../assets/icons/UserIcon/Person";
import Down from "../../../assets/icons/UserIcon/Down";
import More from "../../../assets/icons/UserIcon/More";
import Cookies from "universal-cookie";

const UserTopBar = ({ setIsOpen }) => {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [userName, setUserName] = useState("");
  const [userFamily, setUserFamily] = useState("");
  const [userRahgiriCo, setUserRahgiriCo] = useState("");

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

  // useEffect(() => {
  //   const cookies = new Cookies();
  //   const userName = cookies.get("userName");
  //   const userFamily = cookies.get("userFamily");
  //   setUserName(userName);
  //   setUserFamily(userFamily);
  // }, [location.pathname]);

  useEffect(() => {
    const cookies = new Cookies();
    const updateRahgiri = () => {
      setUserRahgiriCo(cookies.get("userRahgiriCo"));
    };
    const updateName = () => {
      setUserName(cookies.get("userName"));
    };
    const updateFamily = () => {
      setUserFamily(cookies.get("userFamily"));
    };
    window.addEventListener("rahgiriUpdated", updateRahgiri);
    window.addEventListener("rahgiriUpdated", updateName);
    window.addEventListener("rahgiriUpdated", updateFamily);
    return () => {
      window.removeEventListener("rahgiriUpdated", updateRahgiri);
      window.removeEventListener("rahgiriUpdated", updateName);
      window.removeEventListener("rahgiriUpdated", updateFamily);
    };
  }, []);

  return (
    <div className="w-full h-[80px] z940:h-[96px] sm:h-[138px] sm:p-3 sm:flex-col-reverse px-6 flex justify-between items-center bg-white relative">
      <div className="flex w-full justify-start items-center">
        <div onClick={() => setIsOpen(true)} className="hidden cursor-pointer b1115:flex pl-3"><More /></div>
        {/* عنوان صفحه‌ها */}
        {isActive("/user/dashboard") && (
          <p className="text-[18px] font-IRANYekanExtra">داشبورد</p>
        )}
        {isActive("/user/requestsHistory") && (
          <p className="text-[18px] font-IRANYekanExtra">
            تاریخچه درخواست‌های من
          </p>
        )}
        {isActive("/user/licenses") && (
          <p className="text-[18px] font-IRANYekanExtra">مجوزهای من</p>
        )}
        {isActive("/user/notices") && (
          <p className="text-[18px] font-IRANYekanExtra">پیام‌ها و اعلان‌ها</p>
        )}
        {isActive("/user/protests") && (
          <p className="text-[18px] font-IRANYekanExtra">اعتراضات ثبت شده</p>
        )}
        {isActive("/user/documentation") && (
          <p className="text-[18px] font-IRANYekanExtra">مستندات آموزشی</p>
        )}
        {isActive("/user/support") && (
          <p className="text-[18px] font-IRANYekanExtra">تیکت و پشتیبانی</p>
        )}
        {isActive("/user/newTicket") && (
          <p className="text-[18px] font-IRANYekanExtra">ایجاد تیکت جدید</p>
        )}
        {isActive("/user/requestInformation/additional") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
        {isActive("/user/requestInformation/employment") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
        {isActive("/user/requestInformation/job") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
        {isActive("/user/requestInformation/personal") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
        {isActive("/user/requestInformation/uploadDocuments") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
        {isActive("/user/requestInformation/form") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده درخواست {userRahgiriCo}
          </p>
        )}
      </div>
      {/* سمت راست: ساعت، نوتیف، پروفایل */}
      <div className="flex z940:flex-col-reverse z940:items-end w-full justify-end  items-center">
        <div className="ml-3 z940:ml-0 z940:mt-2 max-w-[240px]">
          <p className="text-[15px] font-IRANYekanBold text-[#444] truncate">
            کاربر{" "}
            <span className="font-IRANYekanExtra text-mainBlue">
              {userName} {userFamily}
            </span>
            ، خوش آمدید!
          </p>
        </div>
        {/* ساعت و تاریخ */}
        <div className="flex justify-center items-center">
          <div className="h-[48px] bg-lightLightBlue rounded-[50px] flex items-center px-[15px]">
            <p className="text-[17px] font-IRANYekanExtra text-mainBlue">
              {currentTime}
            </p>
            <p className="text-[18px] mx-1 font-IRANYekanExtra text-mainBlue">
              -
            </p>
            <p className="text-[17px] font-IRANYekanExtra text-mainBlue">
              {currentDate}
            </p>
          </div>

          {/* زنگوله + باکس نوتیف */}
          <div className="relative mr-2">
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              className="relative h-[48px] w-[48px] bg-lightRed flex justify-center items-center rounded-full"
            >
              <Bell color={"#C00000"} />
              <div className="absolute right-0 top-1 w-[11px] h-[11px] bg-darkRed rounded-full flex justify-center items-center">
                <p className="text-[10px] font-IRANYekanExtra text-white">1</p>
              </div>
            </button>

            {showNotifications && (
              <div
                className="
          fixed
          top-[80px]          /* کمی زیر نوار بالایی */
          left-6             /* نزدیک زنگوله سمت راست صفحه */
          w-[260px]
          bg-white
          rounded-[12px]
          shadow-mainBlueButtonShadow
          border border-borderGray
          py-3 px-3
          z-[9999]
        "
              >
                <p className="text-[14px] font-IRANYekanBold text-justify leading-relaxed">
                  برای درخواست شما با کد رهگیری 125697458 نقص مدارک اعلام شده است.
                </p>


              </div>
            )}
          </div>

          {/* پروفایل و آیکن پایین */}
          {/* <div className="h-[48px] w-[48px] bg-mainYellow flex justify-center items-center rounded-full mr-2">
            <Person />
          </div>
          <div className="mr-[6px]">
            <Down />
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default UserTopBar;
