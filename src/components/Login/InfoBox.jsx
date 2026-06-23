import DashboardTopBox from "../User/UserDashboardComponents/DashboardTopBox";
import SheetOk from "../../assets/icons/UserIcon/SheetOk";
const InfoBox = () => {

    return (
        <>
            <div className="rounded-2xl py-[35px] px-[25px]  bg-white shadow-mainBlueButtonShadow h-fit">
                <span className="font-IRANYekanExtra text-mainBlue text-[18px]">
                    معرفی سامانه صدور مجوز کاریابی‌های غیردولتی داخلی و خارجی
                </span>
                <p className="font-IRANYekanMedium text-black text-[16px] text-justify my-5">
                    به‌منظور تسریع در پاسخ‌گویی به متقاضیان و فراهم‌سازی دسترسی به‌موقع به آمار و اطلاعات مرتبط با ثبت درخواست صدور مجوز فعالیت کاریابی‌ها، «سامانه الکترونیکی ثبت و صدور مجوز کاریابی‌های غیردولتی» در سراسر کشور راه‌اندازی شده است. بر همین اساس، ادارات کل تعاون، کار و رفاه اجتماعی موظف‌اند ضمن اطلاع‌رسانی شفاف به متقاضیان درباره نحوه ثبت و ارسال درخواست در سامانه، تمامی مراحل مربوط به اخذ مجوز فعالیت کاریابی را به‌صورت کاملاً الکترونیکی مدیریت و اجرا کنند.
                </p>

                <div className="w-full grid grid-cols-2 gap-3">
                    <div className="col-span-1 lg:col-span-2 h-[100px] bg-mainBlue rounded-[15px]"><DashboardTopBox title={'مجوزهای صادر شده کاریابی خارجی'} number={'1080'} icon={<SheetOk />} /></div>
                    <div className="col-span-1 lg:col-span-2 h-[100px] bg-lightBlue rounded-[15px]"><DashboardTopBox title={'مجوزهای صادر شده کاریابی داخلی '} number={'4369'} icon={<SheetOk />} /></div>
                </div>
            </div>
        </>
    )
}

export default InfoBox;