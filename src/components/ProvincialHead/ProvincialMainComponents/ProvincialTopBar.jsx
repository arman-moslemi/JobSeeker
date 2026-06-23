import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Bell from "../../../assets/icons/UserIcon/Bell";
import Person from "../../../assets/icons/UserIcon/Person";
import Down from "../../../assets/icons/UserIcon/Down";
import More from "../../../assets/icons/UserIcon/More";
import Cookies from "universal-cookie";

const internalRequestTitles = {
  initialReview:
    "درخواست‌های در انتظار بررسی اولیه و بارگذاری گزارش ارزیابی و تعیین زمان جلسه و ارسال دعوتنامه",
  defectReReview:
    "درخواست‌های رفع نقص شده و نیاز به بررسی مجدد و تعیین زمان جلسه",
  sessionMinutesUpload:
    "درخواست‌های در انتظار بارگذاری صورتجلسه و ابلاغ نتیجه جلسه هیئت استانی به متقاضی",
  taxReceiptVerification:
    "درخواست‌های در انتظار صحت‌سنجی قبض مالیاتی و بررسی کارشناس",
  workplaceInfoReview:
    "درخواست‌های در انتظار بررسی اطلاعات مکان کاریابی و بررسی کارشناس",
  securityEvaluationResults: "نتایج ارزیابی حراست",
  issuedLicenses: "مجوزهای صادر شده",
};

const ProvincialTopBar = ({ setIsOpen }) => {
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [showNotifications, setShowNotifications] = useState(false); // ✅ برای باز/بسته کردن باکس زنگوله

  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  const pathname = location.pathname;
  const segments = pathname.split("/");
  const { user } = location.state || {};
  const isEdit = !!user?.id;
  const cookies = new Cookies();
  const role2 = cookies.get("Role");
  const alertNearDeadline = cookies.get("alertNearDeadline");


  useEffect(() => {
    console.log('fff');
    console.log(alertNearDeadline);
    console.log(role2);
  }, []);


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

  return (
    <div className="w-full h-[80px] z940:h-[96px] sm:h-[142px] sm:p-3 sm:flex-col-reverse px-6 flex justify-between items-center bg-white">
      <div className="flex w-full justify-start items-center sm:mt-2">
        <div onClick={() => setIsOpen(true)} className="hidden cursor-pointer b1115:flex pl-3"><More /></div>
        {/* عنوان صفحه‌ها */}
        {isActive("/provincial/dashboard") && (
          <p className="text-[18px] font-IRANYekanExtra">داشبورد</p>
        )}
        {isActive("/provincial/internal/dashboard") && (
          <p className="text-[18px] font-IRANYekanExtra">کاریابی داخلی</p>
        )}
        {isActive("/provincial/external/dashboard") && (
          <p className="text-[18px] font-IRANYekanExtra">کاریابی خارجی</p>
        )}

        {segments[1] === "provincial" &&
          segments[2] === "internal" &&
          segments.length === 4 && (
            <p className="text-[18px] font-IRANYekanExtra">
              {internalRequestTitles[segments[3]]}
            </p>
          )}

        {segments[1] === "provincial" &&
          segments[2] === "internal" &&
          segments.length === 5 && (
            <p className="text-[18px] font-IRANYekanExtra">
              مشاهده درخواست {segments[4]}
            </p>
          )}

        {isActive("/provincial/oldAgenciesList") && (
          <p className="text-[18px] font-IRANYekanExtra">
            لیست کاریابی‌های قدیمی
          </p>
        )}
        {isActive("/provincial/oldAgenciesList/detail") && (
          <p className="text-[18px] font-IRANYekanExtra">
            مشاهده اطلاعات کاریابی
          </p>
        )}
        {isActive("/provincial/addOldAgency") && (
          <p className="text-[18px] font-IRANYekanExtra">ثبت کاریابی قدیمی</p>
        )}
        {isActive("/provincial/usersList") && (
          <p className="text-[18px] font-IRANYekanExtra">کاربران سامانه</p>
        )}
        {isActive("/provincial/usersList/add") && (
          <p className="text-[18px] font-IRANYekanExtra">{isEdit ? "ویرایش کاربر" : "افزودن کاربر"}</p>
        )}
      </div>
      {/* سمت راست: ساعت، نوتیفیکیشن، پروفایل */}
      <div className="flex z940:flex-col-reverse z940:items-end w-full justify-end  items-center">
        <div className="ml-3 z940:ml-0 z940:mt-2 max-w-[280px]">
          <p className="text-[15px] font-IRANYekanBold text-[#444] truncate">
            کاربر{" "}
            {role2 === "ExpertOstan" ?
              <span className="font-IRANYekanExtra text-mainBlue">
                کارشناس استانی
              </span>
              :
              <span className="font-IRANYekanExtra text-mainBlue">
                رئیس هیئت استانی
              </span>}
            ، خوش آمدید!
          </p>
        </div>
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

          {/* زنگوله + باکس نوتیفیکیشن */}
          <div className="relative mr-2">
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              className="relative h-[48px] w-[48px] bg-lightRed flex justify-center items-center rounded-full mr-2"
            >
              <Bell color={"#C00000"} />
              <div className="absolute right-0 top-1 w-[11px] h-[11px] bg-darkRed rounded-full flex  justify-center items-center ">
                <p className="text-[10px] font-IRANYekanExtra text-white">{alertNearDeadline}</p>
              </div>
            </button>

            {/* باکس نوتیفیکیشن */}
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
                  مهلت پاسخ‌گویی{" "}
                  <span className="font-IRANYekanExtra text-darkRed text-[14px]">۳ مورد</span> از
                  درخواست‌های شما رو به اتمام است. لطفاً هرچه سریع‌تر نسبت به بررسی و
                  ثبت نتیجه اقدام نمایید.
                </p>


              </div>
            )}
          </div>

          {/* آیکن پروفایل و فلش پایین */}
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

export default ProvincialTopBar;
